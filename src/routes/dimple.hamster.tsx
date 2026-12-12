import { createFileRoute } from "@tanstack/react-router";

import { HamsterGame } from "@/components/anniversary/HamsterGame";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/dimple/hamster")({
  loader: () => getAnniversaryGatePage({ data: { page: "dimple-hamster" } }),
  head: () => ({ meta: [
    { title: "Hamster Patch | Our First Anniversary" },
    { name: "description", content: "A playful hamster-care game in Dimple’s anniversary world." },
    { property: "og:title", content: "Hamster Patch | Our First Anniversary" },
    { property: "og:description", content: "A playful hamster-care game in Dimple’s anniversary world." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DimpleHamster,
});

function DimpleHamster() {
  return <HamsterGame result={Route.useLoaderData()} />;
}