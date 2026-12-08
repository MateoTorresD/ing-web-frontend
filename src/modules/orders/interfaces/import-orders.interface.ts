import type { ColumnMapping } from "./column-mapping.interface";

export interface ImportOrdersDto {
  file: File;
  deliveryDate: string;
  mapping: ColumnMapping;
}

export interface ImportOrdersResponse {
  imported: number;
}

export interface ImportRowError {
  /** Row as the user sees it in Excel (the header is row 1). */
  row: number;
  field: string;
  message: string;
}

export interface ImportErrorsResponse {
  message: string;
  errors: ImportRowError[];
  totalErrors: number;
}
