import { useQuery } from "@tanstack/react-query";
import { getPlanAction } from "../actions/get-plan.action";
import { plansKeys } from "../queries/plans.keys";
import { isPlanActive, POLLING_INTERVAL_MS } from "../utils/is-plan-active";

export const usePlanQuery = (uuid: string) => {
  return useQuery({
    queryKey: plansKeys.detail(uuid),
    queryFn: () => getPlanAction(uuid),
    // Refresh while the plan is being calculated.
    refetchInterval: (query) =>
      query.state.data && isPlanActive(query.state.data.status)
        ? POLLING_INTERVAL_MS
        : false,
  });
};
