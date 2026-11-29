import { resolve, sep } from "path";
import indexHtml from "./index.html";
import tmiBundle from "./web/tmi.bundle.js" with { type: "text" };

const rootDir = resolve(process.cwd());

try {
  const server = Bun.serve({
    port: 20626,
    routes: {
      "/": indexHtml,
      "/index.html": indexHtml,
      "/tmi.js": new Response(tmiBundle, {
        headers: { "Content-Type": "application/javascript; charset=utf-8" },
      }),
    },
    async fetch(req: Request): Promise<Response> {
      const url = new URL(req.url);
      const pathname = decodeURIComponent(url.pathname).replace(/^\/+/, "");
      const filePath = resolve(rootDir, pathname);

      if (!filePath.startsWith(rootDir + sep)) {
        return new Response("Forbidden", { status: 403 });
      }

      const file = Bun.file(filePath);
      if (await file.exists()) {
        return new Response(file);
      }

      return new Response("Not Found", { status: 404 });
    },
  });

  console.log(`ChatBlocks running at ${server.url}`);
} catch (err) {
  console.error("Failed to start ChatBlocks:", err);
  prompt("Press Enter to exit...");
  process.exit(1);
}
