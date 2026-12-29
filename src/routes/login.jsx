import { createFileRoute, redirect } from "@tanstack/react-router";
import { meQueryOptions } from "../hooks/useAuth.js";
import Login from "../pages/Login";

export const Route = createFileRoute("/login")({
  component: Login,
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQueryOptions);
    if (user) {
      throw redirect({ to: "/" });
    }
  },
});
