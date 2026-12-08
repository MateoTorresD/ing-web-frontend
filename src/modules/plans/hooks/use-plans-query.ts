import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import { getPlansAction } from "../actions/get-plans.action";
import { plansKeys } from "../queries/plans.keys";
import { isPlanActive, POLLING_INTERVAL_MS } from "../utils/is-plan-active";

export const usePlansQuery = (params: PaginationParams) => {
  return useQuery({
    queryKey: plansKeys.list(params),
    queryFn: () => getPlansAction(params),
    placeholderData: keepPreviousData,
    // Refresh while any plan of the page is still being calculated.
    refetchInterval: (query) =>
      query.state.data?.data.some((plan) => isPlanActive(plan.status))
        ? POLLING_INTERVAL_MS
        : false,
  });
};
