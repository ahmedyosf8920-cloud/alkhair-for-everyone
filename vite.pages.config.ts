// Build configuration used only by GitHub Actions for the GitHub Pages deployment.
// The Lovable build keeps using vite.config.ts unchanged.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    base: "/alkhair-for-everyone/",
  },
  tanstackStart: {
    server: { entry: "server" },
    prerender: {
      enabled: true,
      crawlLinks: true,
      autoSubfolderIndex: true,
      filter: ({ path }: { path: string }) => !path.startsWith("/admin"),
    },
  },
  nitro: {
    preset: "static",
  },
});
