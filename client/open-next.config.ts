import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";
import d1NextTagCache from "@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache";

// Cloudflare Workers 배포용 캐시 구성(#65). Vercel이 알아서 해 주던 ISR을 세 조각으로 나눠 맡긴다:
// 페이지 캐시=R2, 시간 기반 재검증=Durable Object 큐, revalidateTag 즉시 갱신=D1.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  queue: doQueue,
  tagCache: d1NextTagCache,
});
