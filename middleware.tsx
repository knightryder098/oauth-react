import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  console.log(token);
  const isProtected = req.nextUrl.pathname.startsWith("/protected/");
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}
