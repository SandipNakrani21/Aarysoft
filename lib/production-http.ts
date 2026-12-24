import { subscribe } from "node:diagnostics_channel";
import type { IncomingMessage, ServerResponse } from "node:http";

const documentPath = /^\/(?:about|contact|industries|solutions|services|work|insights|careers|privacy|terms)(?:\/[^/.]+)?\/?$/;
const revalidate = "public, max-age=0, must-revalidate";
const noStore = "private, no-cache, no-store, max-age=0, must-revalidate";

// Apply the final response policy in both the generated standalone server and
// the standard launcher. Next's page handler can replace middleware headers.
subscribe("http.server.request.start", (message) => {
  const { request, response } = message as { request: IncomingMessage; response: ServerResponse };
  const path = request.url?.split("?", 1)[0];
  const homepage = path === "/";
  const discovery = path === "/robots.txt" || path === "/sitemap.xml" || path === "/release.json";
  const document = Boolean(path && documentPath.test(path));
  if (!homepage && !discovery && !document) return;
  const cachePolicy = homepage || discovery ? noStore : revalidate;

  const setHeader = response.setHeader.bind(response);
  response.setHeader = (name, value) => {
    if (homepage && name.toLowerCase() === "vary") {
      const tokens = String(value).split(",").map(token => token.trim()).filter(Boolean);
      if (!tokens.some(token => token === "*" || token.toLowerCase() === "accept")) tokens.push("Accept");
      value = [...new Set(tokens)].join(", ");
    }
    return setHeader(name, name.toLowerCase() === "cache-control" ? cachePolicy : value);
  };
  if (homepage) response.setHeader("Vary", "Accept");
  response.setHeader("Cache-Control", cachePolicy);
  response.setHeader("CDN-Cache-Control", homepage || discovery ? "no-store" : "no-cache");
});
