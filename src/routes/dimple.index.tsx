import { createFileRoute } from "@tanstack/react-router";

import { MainAreaPage } from "@/components/anniversary/AnniversaryPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/dimple/")({
  loader: () => getAnniversaryGatePage({ data: { page: "dimple" } }),
  head: () => ({ meta: [
    { title: "Dimple | Our First Anniversary" },
    { name: "description", content: "A personal anniversary page and letter for Dimple." },
    { property: "og:title", content: "Dimple | Our First Anniversary" },
    { property: "og:description", content: "A personal anniversary page and letter for Dimple." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DimpleIndex,
});

function DimpleIndex() {
  return <MainAreaPage gate="dimple" result={Route.useLoaderData()} />;
}