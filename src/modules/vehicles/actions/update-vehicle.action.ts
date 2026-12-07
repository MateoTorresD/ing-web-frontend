import { api } from "@/api/api";
import type { UpdateVehicleDto } from "../interfaces/update-vehicle-dto.interface";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

export const updateVehicleAction = async (
  uuid: string,
  dto: UpdateVehicleDto,
): Promise<VehicleResponse> => {
  const { data } = await api.patch<VehicleResponse>(`/vehicles/${uuid}`, dto);

  return data;
};
