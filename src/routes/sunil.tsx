import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/sunil")({ component: SunilLayout });

function SunilLayout() {
  return <Outlet />;
}