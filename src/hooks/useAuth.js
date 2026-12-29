import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { api } from "../api/axios";

export const meQueryOptions = queryOptions({
  queryKey: ["me"],
  queryFn: async () => {
    try {
      const { data } = await api.get("/auth/me");
      return data;
    } catch (error) {
      if (error.response?.status === 401) {
        return null;
      }
      throw error;
    }
  },
  retry: false,
});

export const useLoginMutation = () =>
  useMutation({
    mutationFn: async ({ phone, pin }) => {
      const { data } = await api.post("/auth/login", { phone, pin });
      return data;
    },
  });

export const useMeQuery = () => useQuery(meQueryOptions);

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await api.post("/auth/logout");
    },
    onSuccess: () => {
      queryClient.setQueryData(["me"], null);
    },
  });
};
