import { z } from "zod";

const DECIMAL_REGEX = /^-?\d+(\.\d+)?$/;

// Coordinates are text inputs: empty means "not provided".
const coordinate = (min: number, max: number, message: string) =>
  z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" ||
        (DECIMAL_REGEX.test(value) &&
          Number(value) >= min &&
          Number(value) <= max),
      message,
    );

export const warehouseFormSchema = z
  .object({
    name: z.string().trim().min(1, "El nombre es obligatorio").max(150),
    addressLine1: z
      .string()
      .trim()
      .min(1, "La dirección es obligatoria")
      .max(255),
    addressLine2: z.string().trim().max(255),
    city: z.string().trim().min(1, "La ciudad es obligatoria").max(100),
    state: z.string().trim().min(1, "El estado es obligatorio").max(100),
    zipCode: z.string().trim().max(20),
    latitude: coordinate(-90, 90, "La latitud debe estar entre -90 y 90"),
    longitude: coordinate(-180, 180, "La longitud debe estar entre -180 y 180"),
  })
  .superRefine((values, ctx) => {
    // Both coordinates or none.
    const message = "Indica latitud y longitud, o deja ambas vacías";

    if (values.latitude !== "" && values.longitude === "") {
      ctx.addIssue({ code: "custom", path: ["longitude"], message });
    }
    if (values.longitude !== "" && values.latitude === "") {
      ctx.addIssue({ code: "custom", path: ["latitude"], message });
    }
  });

export type WarehouseFormValues = z.infer<typeof warehouseFormSchema>;
