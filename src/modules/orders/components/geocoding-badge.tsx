import { GeocodingStatus } from "../enums/geocoding-status.enum";

const LABELS: Record<GeocodingStatus, string> = {
  [GeocodingStatus.PENDING]: "Pendiente",
  [GeocodingStatus.OK]: "Ubicado",
  [GeocodingStatus.FAILED]: "No encontrado",
};

const STYLES: Record<GeocodingStatus, string> = {
  [GeocodingStatus.PENDING]: "bg-muted text-muted-foreground",
  [GeocodingStatus.OK]: "bg-primary/10 text-primary",
  [GeocodingStatus.FAILED]: "bg-destructive/10 text-destructive",
};

interface Props {
  status: GeocodingStatus;
}

export const GeocodingBadge = ({ status }: Props) => (
  <span
    className={`rounded-md px-2 py-0.5 text-xs font-medium ${STYLES[status]}`}
  >
    {LABELS[status]}
  </span>
);
