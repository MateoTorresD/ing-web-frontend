import type { CreateVehicleDto } from "./create-vehicle-dto.interface";

// On update, `null` removes the driver (the backend ignores `undefined`).
export type UpdateVehicleDto = Partial<Omit<CreateVehicleDto, "driverUuid">> & {
  driverUuid?: string | null;
};
