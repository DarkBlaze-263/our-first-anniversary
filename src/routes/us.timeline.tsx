import { createFileRoute } from "@tanstack/react-router";

import { RelationshipSubpage } from "@/components/anniversary/RelationshipPages";
import { getAnniversaryGatePage } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/us/timeline")({
  loader: () => getAnniversaryGatePage({ data: { page: "us" } }),
  head: () => ({ meta: [
    { title: "Our Little Roadmap | Our First Anniversary" },
    { name: "description", content: "A timeline for the dates and experiences Sunil and Dimple want to remember." },
    { property: "og:title", content: "Our Little Roadmap | Our First Anniversary" },
    { property: "og:description", content: "A timeline for the dates and experiences Sunil and Dimple want to remember." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: UsTimeline,
});

function UsTimeline() {
  return <RelationshipSubpage kind="timeline" result={Route.useLoaderData()} />;
}