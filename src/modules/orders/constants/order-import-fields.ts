import type { ColumnMapping } from "../interfaces/column-mapping.interface";

export type ImportFieldKey = keyof ColumnMapping;

export interface ImportField {
  key: ImportFieldKey;
  label: string;
  required: boolean;
  /** Words that, inside a header, suggest this field (lowercase, no accents). */
  keywords: string[];
}

// Order matters: the first fields get the best match of the headers.
export const IMPORT_FIELDS: ImportField[] = [
  {
    key: "address",
    label: "Dirección",
    required: true,
    keywords: ["direccion", "address", "domicilio"],
  },
  {
    key: "weightKg",
    label: "Peso (kg)",
    required: true,
    keywords: ["peso", "kg", "weight"],
  },
  {
    key: "reference",
    label: "Referencia",
    required: false,
    keywords: ["referencia", "pedido", "orden", "guia", "codigo", "reference"],
  },
  {
    key: "city",
    label: "Ciudad",
    required: false,
    keywords: ["ciudad", "city", "canton"],
  },
  {
    key: "customerName",
    label: "Cliente",
    required: false,
    keywords: ["cliente", "customer", "destinatario", "nombre"],
  },
  {
    key: "phone",
    label: "Teléfono",
    required: false,
    keywords: ["telefono", "celular", "movil", "phone"],
  },
  {
    key: "notes",
    label: "Notas",
    required: false,
    keywords: ["nota", "observ", "comentario", "notes"],
  },
];

export const FIELD_LABELS: Record<string, string> = Object.fromEntries(
  IMPORT_FIELDS.map((field) => [field.key, field.label]),
);
