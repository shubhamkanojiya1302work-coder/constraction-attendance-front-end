import { createFileRoute, redirect } from "@tanstack/react-router";
import { meQueryOptions } from "../hooks/useAuth";
import FieldSite from "../pages/FieldSite";

export const Route = createFileRoute("/worker")({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQueryOptions);
    if (!user) {
      throw redirect({ to: "/login" });
    }
  },
  component: FieldSite,
});
