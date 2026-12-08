import { useQuery } from "@tanstack/react-query";
import { getMyRouteAction } from "../actions/get-my-route.action";
import { plansKeys } from "../queries/plans.keys";

export const useMyRouteQuery = (deliveryDate: string) => {
  return useQuery({
    queryKey: plansKeys.myRoute(deliveryDate),
    queryFn: () => getMyRouteAction(deliveryDate),
    enabled: deliveryDate !== "",
    // A 404 means "no route": retrying will not change it.
    retry: false,
  });
};
