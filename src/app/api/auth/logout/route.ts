import { type NextRequest, NextResponse } from "next/server";

// DELETE /api/auth/logout
// → JWT 쿠키 삭제 후 로그인 페이지로 이동
export async function DELETE(req: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", req.url));

  // maxAge: 0 → 즉시 만료 = 쿠키 삭제
  response.cookies.set("access_token", "", { maxAge: 0, path: "/" });
  response.cookies.set("refresh_token", "", { maxAge: 0, path: "/" });

  return response;
}
