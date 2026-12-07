import { useQuery } from "@tanstack/react-query";
import { getActiveWarehousesAction } from "../actions/get-active-warehouses.action";
import { warehousesKeys } from "../queries/warehouses.keys";

/** Active warehouses to fill dropdowns (other modules' foreign keys). */
export const useActiveWarehousesQuery = () => {
  return useQuery({
    queryKey: warehousesKeys.activeOptions(),
    queryFn: getActiveWarehousesAction,
    // Always fresh when a form opens: a warehouse may have just changed.
    staleTime: 0,
  });
};
