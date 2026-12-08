import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeOrderStatusAction } from "../actions/change-order-status.action";
import { ordersKeys } from "../queries/orders.keys";

export const useChangeOrderStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeOrderStatusAction,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ordersKeys.all }),
  });
};
