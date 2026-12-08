import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateOrderAction } from "../actions/update-order.action";
import type { UpdateOrderDto } from "../interfaces/update-order-dto.interface";
import { ordersKeys } from "../queries/orders.keys";

interface UpdateOrderVariables {
  uuid: string;
  dto: UpdateOrderDto;
}

export const useUpdateOrderMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ uuid, dto }: UpdateOrderVariables) =>
      updateOrderAction(uuid, dto),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ordersKeys.all }),
  });
};
