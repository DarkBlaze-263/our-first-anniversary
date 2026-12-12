import { createFileRoute } from "@tanstack/react-router";

import { RelationshipSubpage } from "@/components/anniversary/RelationshipPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/us/gallery")({
  loader: () => getAnniversaryGatePage({ data: { page: "us" } }),
  head: () => ({ meta: [
    { title: "Our Shared Gallery | Our First Anniversary" },
    { name: "description", content: "A gallery for the photos, dates, and notes Sunil and Dimple want to keep." },
    { property: "og:title", content: "Our Shared Gallery | Our First Anniversary" },
    { property: "og:description", content: "A gallery for the photos, dates, and notes Sunil and Dimple want to keep." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: UsGallery,
});

function UsGallery() {
  return <RelationshipSubpage kind="gallery" result={Route.useLoaderData()} />;
}