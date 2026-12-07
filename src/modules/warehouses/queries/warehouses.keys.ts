import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";

export const warehousesKeys = {
  all: ["warehouses"] as const,
  lists: () => [...warehousesKeys.all, "list"] as const,
  list: (params: PaginationParams) =>
    [...warehousesKeys.lists(), params] as const,
  // Under lists() so any warehouse change that invalidates lists also refreshes it.
  activeOptions: () => [...warehousesKeys.lists(), "active-options"] as const,
};
