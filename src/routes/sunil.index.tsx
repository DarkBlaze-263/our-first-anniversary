import { createFileRoute } from "@tanstack/react-router";

import { MainAreaPage } from "@/components/anniversary/AnniversaryPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/sunil/")({
  loader: () => getAnniversaryGatePage({ data: { page: "sunil" } }),
  head: () => ({ meta: [
    { title: "Sunil Kumar | Our First Anniversary" },
    { name: "description", content: "A personal anniversary page for Sunil Kumar." },
    { property: "og:title", content: "Sunil Kumar | Our First Anniversary" },
    { property: "og:description", content: "A personal anniversary page for Sunil Kumar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SunilIndex,
});

function SunilIndex() {
  return <MainAreaPage gate="sunil" result={Route.useLoaderData()} />;
}