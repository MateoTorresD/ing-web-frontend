import { isAxiosError } from "axios";
import type { ImportErrorsResponse } from "../interfaces/import-orders.interface";

/** Returns the per-row errors when the backend answered 422, else null. */
export const getImportErrors = (error: unknown): ImportErrorsResponse | null => {
  if (!isAxiosError<ImportErrorsResponse>(error)) return null;
  if (error.response?.status !== 422) return null;

  const data = error.response.data;
  return Array.isArray(data?.errors) ? data : null;
};
