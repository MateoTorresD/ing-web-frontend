import { api } from "@/api/api";
import type { CreateWarehouseDto } from "../interfaces/create-warehouse-dto.interface";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

export const createWarehouseAction = async (
  dto: CreateWarehouseDto,
): Promise<WarehouseResponse> => {
  const { data } = await api.post<WarehouseResponse>("/warehouses", dto);

  return data;
};
