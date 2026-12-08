import type { OrdersQueryParams } from "../interfaces/orders-query-params.interface";

export const ordersKeys = {
  all: ["orders"] as const,
  lists: () => [...ordersKeys.all, "list"] as const,
  list: (params: OrdersQueryParams) => [...ordersKeys.lists(), params] as const,
};
