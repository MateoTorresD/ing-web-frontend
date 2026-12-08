import { api } from "@/api/api";
import type { PlanDetailResponse } from "../interfaces/plan-response.interface";

export const getPlanAction = async (uuid: string): Promise<PlanDetailResponse> => {
  const { data } = await api.get<PlanDetailResponse>(`/plans/${uuid}`);

  return data;
};
