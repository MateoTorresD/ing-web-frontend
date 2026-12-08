import { api } from "@/api/api";
import type { OrderResponse } from "../interfaces/order-response.interface";

export interface ChangeOrderStatusParams {
  uuid: string;
  isActive: boolean;
}

export const changeOrderStatusAction = async ({
  uuid,
  isActive,
}: ChangeOrderStatusParams): Promise<OrderResponse> => {
  const { data } = await api.patch<OrderResponse>(`/orders/${uuid}/status`, {
    isActive,
  });

  return data;
};
