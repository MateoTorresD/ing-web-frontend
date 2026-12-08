import { api } from "@/api/api";
import type { Paginated } from "@/common/interfaces/paginated.interface";
import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import type { PlanSummaryResponse } from "../interfaces/plan-response.interface";

export const getPlansAction = async (
  params: PaginationParams,
): Promise<Paginated<PlanSummaryResponse>> => {
  const { data } = await api.get<Paginated<PlanSummaryResponse>>("/plans", {
    params,
  });

  return data;
};
