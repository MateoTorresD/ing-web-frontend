import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createVehicleAction } from "../actions/create-vehicle.action";
import { vehiclesKeys } from "../queries/vehicles.keys";

export const useCreateVehicleMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicleAction,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehiclesKeys.all }),
  });
};
