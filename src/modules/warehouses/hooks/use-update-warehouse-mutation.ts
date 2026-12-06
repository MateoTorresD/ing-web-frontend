import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateWarehouseAction } from "../actions/update-warehouse.action";
import type { UpdateWarehouseDto } from "../interfaces/update-warehouse-dto.interface";
import { warehousesKeys } from "../queries/warehouses.keys";

interface UpdateWarehouseVariables {
  uuid: string;
  dto: UpdateWarehouseDto;
}

export const useUpdateWarehouseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ uuid, dto }: UpdateWarehouseVariables) =>
      updateWarehouseAction(uuid, dto),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: warehousesKeys.all }),
  });
};
