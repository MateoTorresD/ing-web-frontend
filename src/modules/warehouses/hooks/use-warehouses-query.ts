import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import { getWarehousesAction } from "../actions/get-warehouses.action";
import { warehousesKeys } from "../queries/warehouses.keys";

export const useWarehousesQuery = (params: PaginationParams) => {
  return useQuery({
    queryKey: warehousesKeys.list(params),
    queryFn: () => getWarehousesAction(params),
    placeholderData: keepPreviousData,
  });
};
