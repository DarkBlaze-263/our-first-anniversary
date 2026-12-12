import { createFileRoute } from "@tanstack/react-router";

import { MainAreaPage } from "@/components/anniversary/AnniversaryPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/us/")({
  loader: () => getAnniversaryGatePage({ data: { page: "us" } }),
  head: () => ({ meta: [
    { title: "Sunil & Dimple | Our First Anniversary" },
    { name: "description", content: "A countdown, shared heart, and little world for Sunil and Dimple." },
    { property: "og:title", content: "Sunil & Dimple | Our First Anniversary" },
    { property: "og:description", content: "A countdown, shared heart, and little world for Sunil and Dimple." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: UsIndex,
});

function UsIndex() {
  return <MainAreaPage gate="us" result={Route.useLoaderData()} />;
}