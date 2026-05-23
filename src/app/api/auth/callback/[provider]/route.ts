import { type NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { signAccessToken, signRefreshToken } from "@/lib/jwt";

type Context = {
  params: Promise<{ provider: string }>;
};

// 카카오·네이버 모두 이 타입으로 통일 → 함수 재사용 가능
type SocialUserInfo = {
  providerId: string;
  nickname: string;
  profileImage: string | null;
  email: string | null;
};

// ── 카카오 ─────────────────────────────────────────────────────────────

// ① code → 카카오 access_token, refresh_token 교환
async function fetchKakaoToken(
  code: string
): Promise<{ access_token: string; refresh_token: string }> {
  const response = await fetch("https://kauth.kakao.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    // URLSearchParams: key=value&key=value 형태의 문자열 자동 생성
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: process.env.NEXT_PUBLIC_KAKAO_REST_API_KEY!,
      redirect_uri: process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI!,
      code,
      client_secret: process.env.KAKAO_CLIENT_SECRET!,
    }),
  });

  if (!response.ok) throw new Error("카카오 토큰 요청 실패");

  return response.json();
}

// ② 카카오 access_token → 유저 정보 조회
async function fetchKakaoUserInfo(kakaoAccessToken: string): Promise<SocialUserInfo> {
  const response = await fetch("https://kapi.kakao.com/v2/user/me", {
    // Bearer 인증: "이 토큰을 가진 사람이 요청한다"는 HTTP 표준 방식
    headers: { Authorization: `Bearer ${kakaoAccessToken}` },
  });

  if (!response.ok) throw new Error("카카오 유저 정보 요청 실패");

  const data = await response.json();
  const account = data.kakao_account;

  // 이메일은 3가지 조건이 모두 충족될 때만 사용 (카카오 스펙)
  const email =
    account?.email_needs_agreement === false &&
    account?.is_email_valid &&
    account?.is_email_verified
      ? account.email
      : null;

  return {
    providerId: String(data.id),
    nickname: account?.profile?.nickname ?? "사용자",
    profileImage: account?.profile?.profile_image_url ?? null,
    email,
  };
}

// ── 네이버 ─────────────────────────────────────────────────────────────

// ① code + state → 네이버 access_token, refresh_token 교환
// 카카오와 달리 네이버는 state도 함께 보내야 토큰을 발급해줌
async function fetchNaverToken(
  code: string,
  state: string
): Promise<{ access_token: string; refresh_token: string }> {
  const response = await fetch("https://nid.naver.com/oauth2.0/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: process.env.NEXT_PUBLIC_NAVER_REST_API_KEY!,
      client_secret: process.env.NAVER_CLIENT_SECRET!,
      redirect_uri: process.env.NEXT_PUBLIC_NAVER_REDIRECT_URL!,
      code,
      state,
    }),
  });

  if (!response.ok) throw new Error("네이버 토큰 요청 실패");

  return response.json();
}

// ② 네이버 access_token → 유저 정보 조회
async function fetchNaverUserInfo(naverAccessToken: string): Promise<SocialUserInfo> {
  const response = await fetch("https://openapi.naver.com/v1/nid/me", {
    headers: { Authorization: `Bearer ${naverAccessToken}` },
  });

  if (!response.ok) throw new Error("네이버 유저 정보 요청 실패");

  const data = await response.json();
  // 네이버는 실제 유저 데이터가 data.response 안에 있음
  const profile = data.response;

  return {
    providerId: profile.id,
    nickname: profile.nickname ?? profile.name ?? "사용자",
    profileImage: profile.profile_image ?? null,
    email: profile.email ?? null,
  };
}

// ── 구글 ─────────────────────────────────────────────────────────────

// ① code → 구글 access_token, refresh_token 교환
async function fetchGoogleToken(
  code: string
): Promise<{ access_token: string; refresh_token: string | null }> {
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URL!,
      code,
    }),
  });

  if (!response.ok) throw new Error("구글 토큰 요청 실패");

  return response.json();
}

// ② 구글 access_token → 유저 정보 조회
async function fetchGoogleUserInfo(googleAccessToken: string): Promise<SocialUserInfo> {
  const response = await fetch("https://www.googleapis.com/oauth2/v2/userinfo", {
    headers: { Authorization: `Bearer ${googleAccessToken}` },
  });

  if (!response.ok) throw new Error("구글 유저 정보 요청 실패");

  const data = await response.json();

  return {
    providerId: data.id,
    // 구글은 name이 풀네임, 닉네임 개념이 없어서 name으로 대체
    nickname: data.name ?? "사용자",
    profileImage: data.picture ?? null,
    email: data.email ?? null,
  };
}

// ── 공통 ───────────────────────────────────────────────────────────────

// ③ DB에서 유저 찾기 → 없으면 가입, 있으면 소셜 refresh_token만 갱신
// provider가 "kakao"든 "naver"든 "google"이든 동일한 로직으로 처리
async function findOrCreateUser(
  provider: string,
  userInfo: SocialUserInfo,
  // 구글은 재로그인 시 refresh_token을 안 줄 수 있으므로 null 허용
  providerRefreshToken: string | null
) {
  const { providerId, nickname, profileImage, email } = userInfo;

  // provider + provider_id 조합으로 기존 유저 조회 (스키마에 @@unique 설정됨)
  const existingSocial = await prisma.userSocial.findUnique({
    where: {
      provider_provider_id: { provider, provider_id: providerId },
    },
    include: { user: true },
  });

  // 기존 유저: refresh_token이 있을 때만 갱신 (구글 재로그인 시 null일 수 있음)
  if (existingSocial) {
    if (providerRefreshToken) {
      await prisma.userSocial.update({
        where: { id: existingSocial.id },
        data: { refresh_token: providerRefreshToken },
      });
    }
    return existingSocial.user;
  }

  // 신규 유저: User와 UserSocial을 한 번의 쿼리로 동시 생성
  return prisma.user.create({
    data: {
      name: nickname,
      nickname,
      email,
      profile_image: profileImage,
      socials: {
        create: {
          provider,
          provider_id: providerId,
          refresh_token: providerRefreshToken,
        },
      },
    },
  });
}

// GET /api/auth/callback/[provider]?code=XXXX(&state=XXXX)
export async function GET(req: NextRequest, ctx: Context) {
  const { provider } = await ctx.params;
  const code = req.nextUrl.searchParams.get("code");

  // 유저가 로그인 취소했거나 code 없이 콜백이 온 경우
  if (!code) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    let userInfo: SocialUserInfo;
    let providerRefreshToken: string | null;

    if (provider === "kakao") {
      const { access_token, refresh_token } = await fetchKakaoToken(code);
      userInfo = await fetchKakaoUserInfo(access_token);
      providerRefreshToken = refresh_token;
    } else if (provider === "naver") {
      // 네이버는 로그인 요청 시 보낸 state를 다시 받아서 토큰 요청에 포함시켜야 함
      const state = req.nextUrl.searchParams.get("state") ?? "";
      const { access_token, refresh_token } = await fetchNaverToken(code, state);
      userInfo = await fetchNaverUserInfo(access_token);
      providerRefreshToken = refresh_token;
    } else if (provider === "google") {
      const { access_token, refresh_token } = await fetchGoogleToken(code);
      userInfo = await fetchGoogleUserInfo(access_token);
      providerRefreshToken = refresh_token;
    } else {
      return NextResponse.redirect(new URL("/login?error=unsupported_provider", req.url));
    }

    // ③ DB 유저 찾기 or 생성
    const user = await findOrCreateUser(provider, userInfo, providerRefreshToken);

    // ④ 우리 서버 JWT 발급 (두 개를 동시에 생성)
    const userId = user.id.toString();
    const [accessToken, refreshToken] = await Promise.all([
      signAccessToken(userId, user.nickname),
      signRefreshToken(userId, user.nickname),
    ]);

    // ⑤ 쿠키에 토큰 담고 홈으로 이동
    const response = NextResponse.redirect(new URL("/", req.url));

    response.cookies.set("access_token", accessToken, {
      httpOnly: true, // JS에서 접근 불가 → XSS 공격 방어
      secure: process.env.NODE_ENV === "production", // 배포 시 HTTPS에서만 전송
      sameSite: "lax", // 외부 사이트에서 쿠키 전송 제한 → CSRF 방어
      maxAge: 60 * 60, // 1시간 (초 단위)
      path: "/",
    });

    response.cookies.set("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30일
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(`[${provider} 로그인 오류]`, error);
    return NextResponse.redirect(new URL("/login?error=auth_failed", req.url));
  }
}
