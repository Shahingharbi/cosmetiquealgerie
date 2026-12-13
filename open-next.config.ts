import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// Cache des pages dans R2 (bucket « cosmetiquealgerie-cache ») : les pages produit
// générées à la demande (dynamicParams) ne sont calculées qu'une fois, puis servies
// depuis le cache, comme l'ISR de Vercel. R2 remplace Workers KV, dont le stockage
// coûtait 0,50 $/Go/mois (20 Go en un mois) ; R2 est gratuit jusqu'à 10 Go puis 0,015 $/Go.
// Le cache régional (Cache API) évite de relire R2 à chaque visite.
// La file en mémoire relance en tâche de fond les pages à revalidate = 86400.
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(r2IncrementalCache, { mode: "long-lived" }),
  queue: memoryQueue,
  enableCacheInterception: true,
});
