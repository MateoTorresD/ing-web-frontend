import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createWarehouseAction } from "../actions/create-warehouse.action";
import { warehousesKeys } from "../queries/warehouses.keys";

export const useCreateWarehouseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWarehouseAction,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: warehousesKeys.lists() }),
  });
};
