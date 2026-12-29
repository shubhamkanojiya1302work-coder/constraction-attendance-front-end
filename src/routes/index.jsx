import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import {
  useMeQuery,
  useLogoutMutation,
  meQueryOptions,
} from "../hooks/useAuth";
import Login from "../pages/Login";

function HomePage() {
  const meQuery = useMeQuery();
  const logoutMutation = useLogoutMutation();
  const navigate = useNavigate();
  if (meQuery.isPending) {
    return <p className="p-6">Loading...</p>;
  }
  if (!meQuery.data) {
    return null;
  }

  return (
    <p className="p-6">
      Welcome back, {meQuery.data.name} ({meQuery.data.role})
      <button
        onClick={() =>
          logoutMutation.mutate(undefined, {
            onSuccess: () => navigate({ to: "/login" }),
          })
        }
        className="ml-6 rounded-md bg-[#965000] px-4 py-2 text-sm text-white"
      >
        logout
      </button>
    </p>
  );
}

export const Route = createFileRoute("/")({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQueryOptions);
    if (!user) {
      throw redirect({ to: "/login" });
    }
  },
  component: HomePage,
});
