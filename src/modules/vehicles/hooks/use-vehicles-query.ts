import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import { getVehiclesAction } from "../actions/get-vehicles.action";
import { vehiclesKeys } from "../queries/vehicles.keys";

export const useVehiclesQuery = (params: PaginationParams) => {
  return useQuery({
    queryKey: vehiclesKeys.list(params),
    queryFn: () => getVehiclesAction(params),
    placeholderData: keepPreviousData,
  });
};
