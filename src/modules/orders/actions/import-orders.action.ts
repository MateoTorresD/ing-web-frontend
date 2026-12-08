import { api } from "@/api/api";
import type {
  ImportOrdersDto,
  ImportOrdersResponse,
} from "../interfaces/import-orders.interface";

export const importOrdersAction = async ({
  file,
  deliveryDate,
  mapping,
}: ImportOrdersDto): Promise<ImportOrdersResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("deliveryDate", deliveryDate);
  // The backend expects the mapping as a JSON string inside the form.
  formData.append("mapping", JSON.stringify(mapping));

  const { data } = await api.post<ImportOrdersResponse>(
    "/orders/imports",
    formData,
  );

  return data;
};
