import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return NextResponse.json({ message: "Invalid origin" }, { status: 403 });
  }

  const response = NextResponse.json({ success: true });

  response.cookies.delete("rigai_token");

  return response;
}
