interface Props {
  isActive: boolean;
}

export const StatusBadge = ({ isActive }: Props) => (
  <span
    className={
      isActive
        ? "rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
        : "rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
    }
  >
    {isActive ? "Activo" : "Inactivo"}
  </span>
);
