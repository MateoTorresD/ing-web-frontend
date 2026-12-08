import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getOrdersAction } from "../actions/get-orders.action";
import type { OrdersQueryParams } from "../interfaces/orders-query-params.interface";
import { ordersKeys } from "../queries/orders.keys";

export const useOrdersQuery = (params: OrdersQueryParams) => {
  return useQuery({
    queryKey: ordersKeys.list(params),
    queryFn: () => getOrdersAction(params),
    placeholderData: keepPreviousData,
  });
};
