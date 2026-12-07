import { api } from "@/api/api";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

export interface ChangeVehicleStatusParams {
  uuid: string;
  isActive: boolean;
}

export const changeVehicleStatusAction = async ({
  uuid,
  isActive,
}: ChangeVehicleStatusParams): Promise<VehicleResponse> => {
  const { data } = await api.patch<VehicleResponse>(
    `/vehicles/${uuid}/status`,
    { isActive },
  );

  return data;
};
