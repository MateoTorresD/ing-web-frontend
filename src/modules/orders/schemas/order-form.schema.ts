import { z } from "zod";

// Same limits as the backend (UX only: the server validates again).
const MAX_WEIGHT_KG = 100000;
const WEIGHT_REGEX = /^\d+([.,]\d{1,2})?$/;

const toNumber = (value: string) => Number(value.replace(",", "."));

export const orderFormSchema = z.object({
  reference: z.string().trim().min(1, "La referencia es obligatoria").max(100),
  address: z.string().trim().min(1, "La dirección es obligatoria").max(255),
  city: z.string().trim().max(100),
  // Text input: parsed to number when sending.
  weightKg: z
    .string()
    .trim()
    .refine(
      (value) =>
        WEIGHT_REGEX.test(value) &&
        toNumber(value) > 0 &&
        toNumber(value) <= MAX_WEIGHT_KG,
      `El peso debe ser mayor que 0 y como máximo ${MAX_WEIGHT_KG} kg (hasta 2 decimales)`,
    ),
  customerName: z.string().trim().max(150),
  phone: z.string().trim().max(50),
  notes: z.string().trim().max(1000),
});

export type OrderFormValues = z.infer<typeof orderFormSchema>;

export const parseWeight = toNumber;
