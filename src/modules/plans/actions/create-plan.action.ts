import { api } from "@/api/api";
import type { PlanSummaryResponse } from "../interfaces/plan-response.interface";

export const createPlanAction = async (
  deliveryDate: string,
): Promise<PlanSummaryResponse> => {
  const { data } = await api.post<PlanSummaryResponse>("/plans", {
    deliveryDate,
  });

  return data;
};
