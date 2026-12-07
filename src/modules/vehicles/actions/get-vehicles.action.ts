import { api } from "@/api/api";
import type { Paginated } from "@/common/interfaces/paginated.interface";
import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

export const getVehiclesAction = async (
  params: PaginationParams,
): Promise<Paginated<VehicleResponse>> => {
  const { data } = await api.get<Paginated<VehicleResponse>>("/vehicles", {
    params,
  });

  return data;
};
