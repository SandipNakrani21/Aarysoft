import { subscribe } from "node:diagnostics_channel";
import type { IncomingMessage, ServerResponse } from "node:http";

const noStore = "private, no-cache, no-store, max-age=0, must-revalidate";

// Apply the final response policy in both the generated standalone server and
// the standard launcher. Next's page handler can replace middleware headers.
subscribe("http.server.request.start", (message) => {
  const { request, response } = message as { request: IncomingMessage; response: ServerResponse };
  const path = request.url?.split("?", 1)[0];
  const homepage = path === "/";
  if (!homepage && path !== "/robots.txt" && path !== "/sitemap.xml") return;

  const setHeader = response.setHeader.bind(response);
  response.setHeader = (name, value) => {
    if (homepage && name.toLowerCase() === "vary") {
      const tokens = String(value).split(",").map(token => token.trim()).filter(Boolean);
      if (!tokens.some(token => token === "*" || token.toLowerCase() === "accept")) tokens.push("Accept");
      value = [...new Set(tokens)].join(", ");
    }
    return setHeader(name, name.toLowerCase() === "cache-control" ? noStore : value);
  };
  if (homepage) response.setHeader("Vary", "Accept");
  response.setHeader("Cache-Control", noStore);
  response.setHeader("CDN-Cache-Control", "no-store");
});
