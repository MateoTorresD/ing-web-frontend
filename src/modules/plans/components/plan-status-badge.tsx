import { PlanStatus } from "../enums/plan-status.enum";

const LABELS: Record<PlanStatus, string> = {
  [PlanStatus.PENDING]: "En cola",
  [PlanStatus.RUNNING]: "Calculando",
  [PlanStatus.DONE]: "Listo",
  [PlanStatus.FAILED]: "Falló",
};

const STYLES: Record<PlanStatus, string> = {
  [PlanStatus.PENDING]: "bg-muted text-muted-foreground",
  [PlanStatus.RUNNING]: "bg-muted text-foreground",
  [PlanStatus.DONE]: "bg-primary/10 text-primary",
  [PlanStatus.FAILED]: "bg-destructive/10 text-destructive",
};

interface Props {
  status: PlanStatus;
}

export const PlanStatusBadge = ({ status }: Props) => (
  <span
    className={`rounded-md px-2 py-0.5 text-xs font-medium ${STYLES[status]}`}
  >
    {LABELS[status]}
  </span>
);
