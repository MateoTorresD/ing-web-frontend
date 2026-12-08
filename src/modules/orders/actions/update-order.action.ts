import { api } from "@/api/api";
import type { OrderResponse } from "../interfaces/order-response.interface";
import type { UpdateOrderDto } from "../interfaces/update-order-dto.interface";

export const updateOrderAction = async (
  uuid: string,
  dto: UpdateOrderDto,
): Promise<OrderResponse> => {
  const { data } = await api.patch<OrderResponse>(`/orders/${uuid}`, dto);

  return data;
};
