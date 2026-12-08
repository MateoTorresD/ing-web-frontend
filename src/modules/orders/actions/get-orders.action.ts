import { api } from "@/api/api";
import type { Paginated } from "@/common/interfaces/paginated.interface";
import type { OrderResponse } from "../interfaces/order-response.interface";
import type { OrdersQueryParams } from "../interfaces/orders-query-params.interface";

export const getOrdersAction = async (
  params: OrdersQueryParams,
): Promise<Paginated<OrderResponse>> => {
  const { data } = await api.get<Paginated<OrderResponse>>("/orders", {
    params,
  });

  return data;
};
