import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

export async function POST(request: NextRequest) {
  console.log("[AUTH LOGIN] Request received");
  console.log("[AUTH LOGIN] API_URL configured:", !!API_URL);
  console.log("[AUTH LOGIN] Request protocol:", request.nextUrl.protocol);

  if (!API_URL) {
    console.error("[AUTH LOGIN] API_URL is not configured");

    return NextResponse.json(
      { message: "API_URL is not configured" },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();

    console.log("[AUTH LOGIN] Credentials received");

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    console.log("[AUTH LOGIN] Backend status:", response.status);

    if (!response.ok) {
      console.error("[AUTH LOGIN] Backend authentication failed");

      return NextResponse.json(
        { message: "Invalid login or password" },
        { status: response.status === 401 ? 401 : 502 },
      );
    }

    const data: { token: string } = await response.json();

    if (!data.token) {
      console.error("[AUTH LOGIN] Token missing in backend response");

      return NextResponse.json(
        { message: "Invalid API response" },
        { status: 502 },
      );
    }

    const result = NextResponse.json({ success: true });

    result.cookies.set("rigai_token", data.token, {
      httpOnly: true,
      secure: false, // TEMP: testing over HTTP
      // secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    console.log("[AUTH LOGIN] Token received and cookie configured");
    console.log("[AUTH LOGIN] Cookie Secure: false");

    return result;
  } catch (error) {
    console.error("[AUTH LOGIN] Error:", error);

    return NextResponse.json(
      { message: "Authentication service unavailable" },
      { status: 502 },
    );
  }
}
