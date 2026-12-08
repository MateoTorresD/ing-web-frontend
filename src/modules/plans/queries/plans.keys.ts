import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";

export const plansKeys = {
  all: ["plans"] as const,
  lists: () => [...plansKeys.all, "list"] as const,
  list: (params: PaginationParams) => [...plansKeys.lists(), params] as const,
  detail: (uuid: string) => [...plansKeys.all, "detail", uuid] as const,
};
