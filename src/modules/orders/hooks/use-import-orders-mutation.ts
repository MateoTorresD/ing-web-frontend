import { useMutation, useQueryClient } from "@tanstack/react-query";
import { importOrdersAction } from "../actions/import-orders.action";
import { ordersKeys } from "../queries/orders.keys";

export const useImportOrdersMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: importOrdersAction,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ordersKeys.all }),
  });
};
