import { getAuthToken } from "@/lib/server/auth";
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

async function proxy(request: NextRequest, { params }: RouteContext) {
  const token = await getAuthToken();

  if (!token) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (!API_URL) {
    return NextResponse.json(
      { message: "API_URL is not configured" },
      { status: 500 },
    );
  }

  const isReadOnly = ["GET", "HEAD"].includes(request.method);

  if (!isReadOnly) {
    const origin = request.headers.get("origin");
    const host =
      request.headers.get("x-forwarded-host") || request.headers.get("host");

    let validOrigin = false;

    try {
      validOrigin =
        !!origin &&
        !!host &&
        new URL(origin).host === host.split(",")[0].trim();
    } catch {
      validOrigin = false;
    }

    if (!validOrigin) {
      return NextResponse.json({ message: "Invalid origin" }, { status: 403 });
    }
  }

  const { path } = await params;

  const endpoint = path.map(encodeURIComponent).join("/");
  const url = `${API_URL}/api/${endpoint}${request.nextUrl.search}`;

  try {
    const response = await fetch(url, {
      method: request.method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(request.headers.get("content-type") && {
          "Content-Type": request.headers.get("content-type")!,
        }),
      },
      body: isReadOnly ? undefined : await request.arrayBuffer(),
      cache: "no-store",
      redirect: "manual",
    });

    return new NextResponse(response.body, {
      status: response.status,
      headers: {
        ...(response.headers.get("content-type") && {
          "Content-Type": response.headers.get("content-type")!,
        }),
      },
    });
  } catch {
    return NextResponse.json(
      { message: "Backend unavailable" },
      { status: 502 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
