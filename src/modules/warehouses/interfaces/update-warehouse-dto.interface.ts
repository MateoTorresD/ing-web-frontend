import type { CreateWarehouseDto } from "./create-warehouse-dto.interface";

// On update, `null` clears an optional value (the backend ignores `undefined`).
export type UpdateWarehouseDto = Partial<
  Omit<CreateWarehouseDto, "addressLine2" | "zipCode" | "latitude" | "longitude">
> & {
  addressLine2?: string | null;
  zipCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
};
