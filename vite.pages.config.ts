// Build configuration used only by GitHub Actions for the GitHub Pages deployment.
// The Lovable build keeps using vite.config.ts unchanged.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const base = "/alkhair-for-everyone/";

export default defineConfig({
  vite: { base },
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoSubfolderIndex: true,
      filter: ({ path }: { path: string }) => !path.startsWith("/admin"),
    },
    pages: [
      { path: "/" },
      { path: "/about" },
      { path: "/activities" },
      { path: "/news" },
      { path: "/contact" },
      { path: "/privacy" },
      { path: "/transparency" },
      { path: "/video" },
    ],
  },
});
