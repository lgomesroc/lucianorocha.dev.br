import "dotenv/config";
import express from "express";
import { createServer } from "http";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { publicPlatformScript } from "./publicConfig";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain").send("User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: https://lucianorocha.dev.br/sitemap.xml\n");
  });
  app.get("/sitemap.xml", (_req, res) => {
    const routes = ["/", "/blog", "/categoria/desenvolvimento", "/categoria/carreira-em-ti", "/categoria/ferramentas-e-tecnologia", "/artigo/pensar-melhor-antes-de-escrever-codigo", "/artigo/documentacao-que-ajuda-o-time-a-andar", "/artigo/carreira-tecnica-sem-corrida-infinita", "/artigo/ferramentas-devem-reduzir-friccao", "/projetos", "/projeto/ti-vagas", "/projeto/matchcv", "/projeto/bustrack", "/projeto/bustrack-go", "/projeto/cloud-energy-monitor", "/projeto/service-flow-api", "/sobre", "/parcerias", "/contato", "/privacidade", "/cookies", "/termos-de-uso"];
    const urls = routes.map(route => `<url><loc>https://lucianorocha.dev.br${route}</loc></url>`).join("");
    res.type("application/xml").send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
  });
  app.get("/api/platform/config.js", (_req, res) => {
    res.set("Cache-Control", "no-store").type("application/javascript").send(publicPlatformScript());
  });
  registerOAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = Number(process.env.PORT || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT");
  server.on("error", error => { console.error("Server failed:", error.message); process.exit(1); });
  server.listen(port, "0.0.0.0", () => console.log(`Server listening on port ${port}`));
}

startServer().catch(error => { console.error(error); process.exit(1); });
