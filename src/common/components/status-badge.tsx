interface Props {
  isActive: boolean;
  activeLabel?: string;
  inactiveLabel?: string;
}

export const StatusBadge = ({
  isActive,
  activeLabel = "Activo",
  inactiveLabel = "Inactivo",
}: Props) => (
  <span
    className={
      isActive
        ? "rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
        : "rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
    }
  >
    {isActive ? activeLabel : inactiveLabel}
  </span>
);
