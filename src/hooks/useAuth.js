import { useMutation } from "@tanstack/react-query";
import { api } from "../api/axios";

export const useLoginMutation = () =>
  useMutation({
    mutationFn: async ({ phone, pin }) => {
      const { data } = await api.post("/auth/login", { phone, pin });
      return data;
    },
  });
