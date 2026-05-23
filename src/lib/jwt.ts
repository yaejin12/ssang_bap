import { SignJWT, jwtVerify, type JWTPayload } from "jose";

// JWT_SECRET: .env.local에 있는 비밀 키 → 바이트로 변환해서 사용
const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

// 토큰 안에 담을 데이터 타입 정의
export interface TokenPayload extends JWTPayload {
  sub: string; // 유저 ID (BigInt라 string으로 변환해서 저장)
  nickname: string;
}

/**
 * Access Token 발급 (유효기간 1시간)
 * 매 API 요청마다 검증하는 짧은 토큰
 */
export async function signAccessToken(
  sub: string,
  nickname: string
): Promise<string> {
  return new SignJWT({ sub, nickname })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(secret);
}

/**
 * Refresh Token 발급 (유효기간 30일)
 * Access Token 만료 시 재발급받는 데 쓰는 토큰
 * DB에도 저장해서 서버 측에서 무효화 가능
 */
export async function signRefreshToken(
  sub: string,
  nickname: string
): Promise<string> {
  return new SignJWT({ sub, nickname })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
}

/**
 * 토큰 검증
 * 위조됐거나 만료됐으면 jwtVerify가 에러를 던짐
 */
export async function verifyToken(token: string): Promise<TokenPayload> {
  const { payload } = await jwtVerify(token, secret);
  return payload as TokenPayload;
}
