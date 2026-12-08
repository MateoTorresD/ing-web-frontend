import { PlanStatus } from "../enums/plan-status.enum";

/** A plan that is still being calculated: the screens keep refreshing it. */
export const isPlanActive = (status: PlanStatus): boolean =>
  status === PlanStatus.PENDING || status === PlanStatus.RUNNING;

export const POLLING_INTERVAL_MS = 3000;
