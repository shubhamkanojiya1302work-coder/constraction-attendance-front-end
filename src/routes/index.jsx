import { createFileRoute } from "@tanstack/react-router";
import { useMeQuery, useLogoutMutation } from "../hooks/useAuth";
import Login from "../pages/Login";

function HomePage() {
  const meQuery = useMeQuery();
  const logoutMutation = useLogoutMutation();
  if (meQuery.isPending) {
    return <p className="p-6">Loading...</p>;
  }
  if (!meQuery.data) {
    return <Login />;
  }

  return (
    <p className="p-6">
      Welcome back, {meQuery.data.name} ({meQuery.data.role})
      <button
        onClick={() => logoutMutation.mutate()}
        className="ml-6 rounded-md bg-[#965000] px-4 py-2 text-sm text-white"
      >
        logout
      </button>
    </p>
  );
}

export const Route = createFileRoute("/")({ component: HomePage });
