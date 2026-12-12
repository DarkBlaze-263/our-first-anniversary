import { createFileRoute } from "@tanstack/react-router";

import { AlbumPage } from "@/components/anniversary/AnniversaryPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/sunil/memories")({
  loader: () => getAnniversaryGatePage({ data: { page: "sunil-memories" } }),
  head: () => ({ meta: [
    { title: "Sunil’s Polaroid Album | Our First Anniversary" },
    { name: "description", content: "A private Polaroid-style album for Sunil’s favorite photos." },
    { property: "og:title", content: "Sunil’s Polaroid Album | Our First Anniversary" },
    { property: "og:description", content: "A private Polaroid-style album for Sunil’s favorite photos." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SunilMemories,
});

function SunilMemories() {
  return <AlbumPage page="sunil-memories" result={Route.useLoaderData()} />;
}