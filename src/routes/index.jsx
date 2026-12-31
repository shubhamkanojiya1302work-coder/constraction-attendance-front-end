import { createFileRoute, redirect } from "@tanstack/react-router";
import { meQueryOptions } from "../hooks/useAuth";

//
export const Route = createFileRoute("/")({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQueryOptions);
    if (!user) {
      throw redirect({ to: "/login" });
    }
    throw redirect({ to: "/worker" });
  },
});
