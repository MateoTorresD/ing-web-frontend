import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateVehicleAction } from "../actions/update-vehicle.action";
import type { UpdateVehicleDto } from "../interfaces/update-vehicle-dto.interface";
import { vehiclesKeys } from "../queries/vehicles.keys";

interface UpdateVehicleVariables {
  uuid: string;
  dto: UpdateVehicleDto;
}

export const useUpdateVehicleMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ uuid, dto }: UpdateVehicleVariables) =>
      updateVehicleAction(uuid, dto),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehiclesKeys.all }),
  });
};
