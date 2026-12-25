import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  console.log("LOGOUT DEBUG:", {
    origin,
    requestOrigin: request.nextUrl.origin,
    host,
    forwardedHost,
    forwardedProto,
  });

  if (origin !== request.nextUrl.origin) {
    return NextResponse.json({ message: "Invalid origin" }, { status: 403 });
  }

  const response = NextResponse.json({ success: true });

  response.cookies.delete("rigai_token");

  return response;
}
