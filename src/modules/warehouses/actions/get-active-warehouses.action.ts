import { api } from "@/api/api";
import type { Paginated } from "@/common/interfaces/paginated.interface";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

// Matches the backend's maximum page size: enough for a dropdown.
const OPTIONS_LIMIT = 100;

export const getActiveWarehousesAction = async (): Promise<
  WarehouseResponse[]
> => {
  const { data } = await api.get<Paginated<WarehouseResponse>>("/warehouses", {
    params: { page: 1, limit: OPTIONS_LIMIT, isActive: true },
  });

  return data.data;
};
