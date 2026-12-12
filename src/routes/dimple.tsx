import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dimple")({ component: DimpleLayout });

function DimpleLayout() {
  return <Outlet />;
}