import { api } from "@/api/api";
import type { Paginated } from "@/common/interfaces/paginated.interface";
import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

export const getWarehousesAction = async (
  params: PaginationParams,
): Promise<Paginated<WarehouseResponse>> => {
  const { data } = await api.get<Paginated<WarehouseResponse>>("/warehouses", {
    params,
  });

  return data;
};
