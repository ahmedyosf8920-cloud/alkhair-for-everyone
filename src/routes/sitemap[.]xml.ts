import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { activities, articles } from "@/lib/site-content";

const BASE_URL = "https://alkhair-for-everyone.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        const dynamic = [
          { routeId: "/activities/$slug", to: "/activities/$slug", slugs: activities.map((a) => a.slug) },
          { routeId: "/news/$slug", to: "/news/$slug", slugs: articles.map((a) => a.slug) },
        ] as const;
        for (const d of dynamic) {
          if (!isSitemapRouteIncluded(router.routesById[d.routeId])) continue;
          for (const slug of d.slugs) {
            const location = router.buildLocation({ to: d.to, params: { slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, d.routeId);
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response("No pages are included in this sitemap.", { status: 404, headers: { "Cache-Control": "no-store" } });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
