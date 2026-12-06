import { useState } from "react";

import { PaginationControls } from "@/common/components/pagination-controls";
import { useClampPage } from "@/common/hooks/use-clamp-page";
import { usePageParam } from "@/common/hooks/use-page-param";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { Button } from "@/components/ui/button";
import { ChangeWarehouseStatusDialog } from "../components/change-warehouse-status-dialog";
import { WarehouseFormDialog } from "../components/warehouse-form-dialog";
import { WarehousesTable } from "../components/warehouses-table";
import { useWarehousesQuery } from "../hooks/use-warehouses-query";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

const PAGE_SIZE = 10;

type DialogState =
  | { type: "create" }
  | { type: "edit"; warehouse: WarehouseResponse }
  | { type: "status"; warehouse: WarehouseResponse }
  | null;

export const WarehousesPage = () => {
  const { page, setPage } = usePageParam();
  const [dialog, setDialog] = useState<DialogState>(null);

  const { data, isPending, isError, error, isPlaceholderData } =
    useWarehousesQuery({ page, limit: PAGE_SIZE });

  useClampPage(page, data?.meta.totalPages, setPage);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Bodegas</h1>
        <Button onClick={() => setDialog({ type: "create" })}>
          Nueva bodega
        </Button>
      </div>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {data && (
        <WarehousesTable
          warehouses={data.data}
          onEdit={(warehouse) => setDialog({ type: "edit", warehouse })}
          onToggleStatus={(warehouse) =>
            setDialog({ type: "status", warehouse })
          }
        />
      )}

      {data && (
        <PaginationControls
          meta={data.meta}
          onPageChange={setPage}
          disabled={isPlaceholderData}
        />
      )}

      {dialog?.type === "create" && (
        <WarehouseFormDialog onClose={() => setDialog(null)} />
      )}

      {dialog?.type === "edit" && (
        <WarehouseFormDialog
          warehouse={dialog.warehouse}
          onClose={() => setDialog(null)}
        />
      )}

      {dialog?.type === "status" && (
        <ChangeWarehouseStatusDialog
          warehouse={dialog.warehouse}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
};
