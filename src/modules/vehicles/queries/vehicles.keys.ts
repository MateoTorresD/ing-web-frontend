import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";

export const vehiclesKeys = {
  all: ["vehicles"] as const,
  lists: () => [...vehiclesKeys.all, "list"] as const,
  list: (params: PaginationParams) => [...vehiclesKeys.lists(), params] as const,
  availableDrivers: (includeVehicleUuid?: string) =>
    [...vehiclesKeys.all, "available-drivers", includeVehicleUuid] as const,
};
