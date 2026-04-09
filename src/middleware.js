import { NextResponse } from "next/server";

export function middleware(req) {
  // middleware は基本的に何もしない
  // クライアント側で useAuthProtection で認証チェック
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
