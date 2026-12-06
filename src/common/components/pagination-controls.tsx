import { Button } from "@/components/ui/button";
import type { Paginated } from "../interfaces/paginated.interface";

interface Props {
  meta: Paginated<unknown>["meta"];
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export const PaginationControls = ({ meta, onPageChange, disabled }: Props) => {
  const { page, totalPages, total } = meta;

  // Nothing to paginate.
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">
        Página {page} de {totalPages} ({total} registros)
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Siguiente
        </Button>
      </div>
    </div>
  );
};
