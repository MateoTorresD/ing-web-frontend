import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";

export const plansKeys = {
  all: ["plans"] as const,
  lists: () => [...plansKeys.all, "list"] as const,
  list: (params: PaginationParams) => [...plansKeys.lists(), params] as const,
  myRoute: (deliveryDate: string) =>
    [...plansKeys.all, "my-route", deliveryDate] as const,
  detail: (uuid: string) => [...plansKeys.all, "detail", uuid] as const,
};
