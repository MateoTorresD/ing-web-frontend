import { useMutation, useQueryClient } from "@tanstack/react-query";
import { changeVehicleStatusAction } from "../actions/change-vehicle-status.action";
import { vehiclesKeys } from "../queries/vehicles.keys";

export const useChangeVehicleStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeVehicleStatusAction,
    // `all`, not just lists: deactivating frees the driver for the dropdown.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehiclesKeys.all }),
  });
};
