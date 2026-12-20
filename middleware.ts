import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const accepts = (request.headers.get("accept") || "").split(",").map(value => {
    const [type, ...params] = value.trim().toLowerCase().split(";");
    const quality = params.find(param => /^\s*q\s*=/.test(param));
    const q = quality ? Number(quality.split("=")[1]) : 1;
    return { type, q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0 };
  });
  const markdownQuality = Math.max(0, ...accepts.filter(value => value.type === "text/markdown").map(value => value.q));
  const htmlQuality = Math.max(0, ...accepts.filter(value => value.type === "text/html").map(value => value.q));
  const markdown = !request.headers.has("rsc") && markdownQuality > 0 && markdownQuality >= htmlQuality;
  const response = markdown ? NextResponse.rewrite(new URL("/index.md", request.url)) : NextResponse.next();
  response.headers.append("Vary", "Accept");
  response.headers.set("Cache-Control", "private, no-cache, no-store, max-age=0, must-revalidate");
  response.headers.set("CDN-Cache-Control", "no-store");
  return response;
}

export const config = { matcher: ["/"] };
