import { api } from "@/api/api";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

export interface ChangeWarehouseStatusParams {
  uuid: string;
  isActive: boolean;
}

export const changeWarehouseStatusAction = async ({
  uuid,
  isActive,
}: ChangeWarehouseStatusParams): Promise<WarehouseResponse> => {
  const { data } = await api.patch<WarehouseResponse>(
    `/warehouses/${uuid}/status`,
    { isActive },
  );

  return data;
};
