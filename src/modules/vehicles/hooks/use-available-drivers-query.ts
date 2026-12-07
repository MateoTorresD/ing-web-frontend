import { useQuery } from "@tanstack/react-query";
import { getAvailableDriversAction } from "../actions/get-available-drivers.action";
import { vehiclesKeys } from "../queries/vehicles.keys";

/** When editing, pass the vehicle's uuid so its current driver stays listed. */
export const useAvailableDriversQuery = (includeVehicleUuid?: string) => {
  return useQuery({
    queryKey: vehiclesKeys.availableDrivers(includeVehicleUuid),
    queryFn: () => getAvailableDriversAction(includeVehicleUuid),
    // Always fresh when a form opens: drivers may have just been assigned.
    staleTime: 0,
  });
};
