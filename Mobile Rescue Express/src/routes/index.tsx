import { createFileRoute } from "@tanstack/react-router";
import { MobileRescueLanding } from "@/components/MobileRescueLanding";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return <MobileRescueLanding />;
}
