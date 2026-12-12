import { createFileRoute } from "@tanstack/react-router";

import { AlbumPage } from "@/components/anniversary/AnniversaryPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/sunil/voice")({
  loader: () => getAnniversaryGatePage({ data: { page: "sunil-voice" } }),
  head: () => ({ meta: [
    { title: "A Voice-Note Surprise | Our First Anniversary" },
    { name: "description", content: "A private voice-note surprise saved for the anniversary." },
    { property: "og:title", content: "A Voice-Note Surprise | Our First Anniversary" },
    { property: "og:description", content: "A private voice-note surprise saved for the anniversary." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SunilVoice,
});

function SunilVoice() {
  return <AlbumPage page="sunil-voice" result={Route.useLoaderData()} />;
}