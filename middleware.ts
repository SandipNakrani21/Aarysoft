import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const accepts = (request.headers.get("accept") || "").split(",");
  const markdown = accepts.some(value => {
    const [type, ...params] = value.trim().toLowerCase().split(";");
    return type === "text/markdown" && !params.some(p => /^\s*q\s*=\s*0(?:\.0*)?\s*$/.test(p));
  });
  const response = markdown ? NextResponse.rewrite(new URL("/index.md", request.url)) : NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = { matcher: ["/"] };
