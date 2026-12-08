import { api } from "@/api/api";
import type { MyRouteResponse } from "../interfaces/plan-response.interface";

export const getMyRouteAction = async (
  deliveryDate: string,
): Promise<MyRouteResponse> => {
  const { data } = await api.get<MyRouteResponse>("/plans/my-route", {
    params: { deliveryDate },
  });

  return data;
};
