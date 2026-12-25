import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");

  if (!origin || new URL(origin).host !== host) {
    return NextResponse.json({ message: "Invalid origin" }, { status: 403 });
  }

  const response = NextResponse.json({ success: true });

  response.cookies.set("rigai_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(0),
  });

  return response;
}
