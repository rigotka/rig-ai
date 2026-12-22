import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

export async function POST(request: NextRequest) {
  if (!API_URL) {
    return NextResponse.json(
      { message: "API_URL is not configured" },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();

    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Invalid login or password" },
        { status: response.status === 401 ? 401 : 502 },
      );
    }

    const data: { token: string } = await response.json();

    if (!data.token) {
      return NextResponse.json(
        { message: "Invalid API response" },
        { status: 502 },
      );
    }

    const result = NextResponse.json({ success: true });

    result.cookies.set("rigai_token", data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    return result;
  } catch {
    return NextResponse.json(
      { message: "Authentication service unavailable" },
      { status: 502 },
    );
  }
}
