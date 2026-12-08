import { api } from "@/api/api";
import type { ExcelPreviewResponse } from "../interfaces/excel-preview-response.interface";

export const previewOrdersExcelAction = async (
  file: File,
): Promise<ExcelPreviewResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  // No Content-Type header: the browser adds it with the multipart boundary.
  const { data } = await api.post<ExcelPreviewResponse>(
    "/orders/imports/preview",
    formData,
  );

  return data;
};
