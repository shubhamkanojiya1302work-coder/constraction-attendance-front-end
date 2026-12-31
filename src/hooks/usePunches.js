import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/axios";

export const useMyLogQuery = () =>
  useQuery({
    queryKey: ["my-log"],
    queryFn: async () => {
      const { data } = await api.get("/punches/my-log");
      return data;
    },
  });

export const useCheckInMutation = () => {
  const querClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ accessCode }) => {
      const { data } = await api.post("/punches/check-in", { accessCode });
      return data;
    },
    onSuccess: () => {
      querClient.invalidateQueries({ queryKey: ["my-log"] });
    },
  });
};

export const useCheckOutMutation = () => {
  const querClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ accessCode }) => {
      const { data } = await api.post("/punches/check-out", { accessCode });
      return data;
    },
    onSuccess: () => {
      querClient.invalidateQueries({ queryKey: ["my-log"] });
    },
  });
};
