import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeWarehouseStatusAction } from "../actions/change-warehouse-status.action";
import { warehousesKeys } from "../queries/warehouses.keys";

export const useChangeWarehouseStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeWarehouseStatusAction,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: warehousesKeys.lists() }),
  });
};
