import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPlanAction } from "../actions/create-plan.action";
import { plansKeys } from "../queries/plans.keys";

export const useCreatePlanMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPlanAction,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: plansKeys.all }),
  });
};
