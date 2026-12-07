import { z } from "zod";

// Same limits as the backend (UX only: the server validates again).
const MAX_CAPACITY = 100000;
const PLATE_REGEX = /^[A-Za-z]{3}-?\d{3,4}$/;
const CAPACITY_REGEX = /^\d+(\.\d{1,2})?$/;

/** Value of the driver dropdown when the vehicle has no driver. */
export const NO_DRIVER = "none";

export const vehicleFormSchema = z.object({
  name: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  plate: z
    .string()
    .trim()
    .regex(PLATE_REGEX, "Formato inválido: 3 letras y 3 o 4 dígitos (ABC-1234)"),
  // Text input: parsed to number when sending.
  capacity: z
    .string()
    .trim()
    .refine(
      (value) =>
        CAPACITY_REGEX.test(value) &&
        Number(value) > 0 &&
        Number(value) <= MAX_CAPACITY,
      `La capacidad debe ser mayor que 0 y como máximo ${MAX_CAPACITY} (hasta 2 decimales)`,
    ),
  departureWarehouseUuid: z.uuid("Selecciona la bodega de salida"),
  arrivalWarehouseUuid: z.uuid("Selecciona la bodega de llegada"),
  driverUuid: z.string(),
});

export type VehicleFormValues = z.infer<typeof vehicleFormSchema>;
