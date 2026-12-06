import { api } from "@/api/api";
import type { UpdateWarehouseDto } from "../interfaces/update-warehouse-dto.interface";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

export const updateWarehouseAction = async (
  uuid: string,
  dto: UpdateWarehouseDto,
): Promise<WarehouseResponse> => {
  const { data } = await api.patch<WarehouseResponse>(
    `/warehouses/${uuid}`,
    dto,
  );

  return data;
};
