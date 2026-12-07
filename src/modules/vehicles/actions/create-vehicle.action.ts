import { api } from "@/api/api";
import type { CreateVehicleDto } from "../interfaces/create-vehicle-dto.interface";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

export const createVehicleAction = async (
  dto: CreateVehicleDto,
): Promise<VehicleResponse> => {
  const { data } = await api.post<VehicleResponse>("/vehicles", dto);

  return data;
};
