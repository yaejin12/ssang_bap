import { type NextRequest, NextResponse } from "next/server";

import { verifyToken, signAccessToken } from "@/lib/jwt";

// 로그인 없이 접근 가능한 경로
// /api/auth를 열어둬야 로그인/콜백 API 자체가 막히지 않음
const PUBLIC_PATHS = ["/login", "/api/auth"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPublic = PUBLIC_PATHS.some((path) => pathname.startsWith(path));
  if (isPublic) return NextResponse.next();

  const accessToken = req.cookies.get("access_token")?.value;

  // access_token이 있고 유효하면 바로 통과
  if (accessToken) {
    try {
      await verifyToken(accessToken);
      return NextResponse.next();
    } catch {
      // 만료된 경우 아래 refresh token 로직으로 넘어감
    }
  }

  // access_token 없거나 만료 → refresh_token으로 재발급 시도
  const refreshToken = req.cookies.get("refresh_token")?.value;

  if (!refreshToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const payload = await verifyToken(refreshToken);

    // 새 access_token 발급
    const newAccessToken = await signAccessToken(payload.sub, payload.nickname);

    // 요청은 통과시키면서 새 access_token을 쿠키에 저장
    const response = NextResponse.next();
    response.cookies.set("access_token", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60, // 1시간
      path: "/",
    });

    return response;
  } catch {
    // refresh_token도 만료 → 로그인으로
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

// _next(Next.js 내부 파일), favicon, 이미지 경로는 제외
export const config = {
  matcher: ["/((?!_next|favicon.ico|img|fonts).*)"],
};
