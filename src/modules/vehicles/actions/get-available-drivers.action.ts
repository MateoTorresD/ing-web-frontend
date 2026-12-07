import { api } from "@/api/api";
import type { AvailableDriverResponse } from "../interfaces/available-driver-response.interface";

export const getAvailableDriversAction = async (
  includeVehicleUuid?: string,
): Promise<AvailableDriverResponse[]> => {
  const { data } = await api.get<AvailableDriverResponse[]>(
    "/vehicles/available-drivers",
    { params: { includeVehicleUuid } },
  );

  return data;
};
