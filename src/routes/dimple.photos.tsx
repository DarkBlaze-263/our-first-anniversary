import { createFileRoute } from "@tanstack/react-router";

import { AlbumPage } from "@/components/anniversary/AnniversaryPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/dimple/photos")({
  loader: () => getAnniversaryGatePage({ data: { page: "dimple-photos" } }),
  head: () => ({ meta: [
    { title: "Dimple’s Photo Nook | Our First Anniversary" },
    { name: "description", content: "A private collection of framed photos and captions for Dimple." },
    { property: "og:title", content: "Dimple’s Photo Nook | Our First Anniversary" },
    { property: "og:description", content: "A private collection of framed photos and captions for Dimple." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DimplePhotos,
});

function DimplePhotos() {
  return <AlbumPage page="dimple-photos" result={Route.useLoaderData()} />;
}