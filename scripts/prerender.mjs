// Static prerender (SSG) step, run after the client and SSR builds.
//
// Renders each route with React on the server and writes real HTML into
// dist/, so search engines and link previews see the full page content and
// <head> tags without running JavaScript. The browser then hydrates it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-->")) {
  throw new Error("dist/index.html is missing the <!--app-html--> / <!--app-head--> placeholders");
}

const routes = [
  { url: "/", file: "index.html" },
  // Any unknown URL renders the NotFound route; served via ErrorDocument in .htaccess.
  { url: "/__not-found__", file: "404.html" },
];

for (const { url, file } of routes) {
  const { html, head } = render(url);
  const page = template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
  fs.writeFileSync(path.join(dist, file), page);
  console.log(`prerendered ${url} -> dist/${file} (${(page.length / 1024).toFixed(1)} KB)`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
