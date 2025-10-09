import { NextResponse } from "next/server";

export const config = { matcher: ["/:path*"] };

export function middleware(req) {
  const { pathname } = req.nextUrl;
  return pathname !== "/"
    ? NextResponse.redirect(`https://github.com${pathname}`)
    : NextResponse.next();
}
