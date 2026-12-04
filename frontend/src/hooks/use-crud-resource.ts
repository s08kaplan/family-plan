import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "~/lib/api-client";

export function createResourceHooks<TItem, TCreate, TUpdate = Partial<TCreate>>(
  resourceKey: string,
  endpoint: string
) {
  const queryKey = [resourceKey] as const;

  function useList() {
    return useQuery({
      queryKey,
      queryFn: async () => {
        const res = await apiRequest<TItem[]>(endpoint);
        return res.data ?? [];
      },
    });
  }

  function useCreate() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: (payload: TCreate) =>
        apiRequest<TItem>(endpoint, {
          method: "POST",
          body: JSON.stringify(payload),
        }),
      onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    });
  }

  function useUpdate() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: ({ id, payload }: { id: string; payload: TUpdate }) =>
        apiRequest<TItem>(`${endpoint}/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        }),
      onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    });
  }

  function useRemove() {
    const queryClient = useQueryClient();
    return useMutation({
      mutationFn: (id: string) =>
        apiRequest<null>(`${endpoint}/${id}`, {
          method: "DELETE",
        }),
      onSuccess: () => queryClient.invalidateQueries({ queryKey }),
    });
  }

  return { queryKey, useList, useCreate, useUpdate, useRemove };
}