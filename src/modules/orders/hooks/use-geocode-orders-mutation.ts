import { useMutation, useQueryClient } from "@tanstack/react-query";
import { geocodeOrdersAction } from "../actions/geocode-orders.action";
import { ordersKeys } from "../queries/orders.keys";

export const useGeocodeOrdersMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: geocodeOrdersAction,
    // Also on error: some orders may have been located before it failed.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ordersKeys.all }),
  });
};
