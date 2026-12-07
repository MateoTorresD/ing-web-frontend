import { useState } from "react";

import { PaginationControls } from "@/common/components/pagination-controls";
import { useClampPage } from "@/common/hooks/use-clamp-page";
import { usePageParam } from "@/common/hooks/use-page-param";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { Button } from "@/components/ui/button";
import { ChangeVehicleStatusDialog } from "../components/change-vehicle-status-dialog";
import { VehicleFormDialog } from "../components/vehicle-form-dialog";
import { VehiclesTable } from "../components/vehicles-table";
import { useVehiclesQuery } from "../hooks/use-vehicles-query";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

const PAGE_SIZE = 10;

type DialogState =
  | { type: "create" }
  | { type: "edit"; vehicle: VehicleResponse }
  | { type: "status"; vehicle: VehicleResponse }
  | null;

export const VehiclesPage = () => {
  const { page, setPage } = usePageParam();
  const [dialog, setDialog] = useState<DialogState>(null);

  const { data, isPending, isError, error, isPlaceholderData } =
    useVehiclesQuery({ page, limit: PAGE_SIZE });

  useClampPage(page, data?.meta.totalPages, setPage);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Vehículos</h1>
        <Button onClick={() => setDialog({ type: "create" })}>
          Nuevo vehículo
        </Button>
      </div>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {data && (
        <VehiclesTable
          vehicles={data.data}
          onEdit={(vehicle) => setDialog({ type: "edit", vehicle })}
          onToggleStatus={(vehicle) => setDialog({ type: "status", vehicle })}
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
        <VehicleFormDialog onClose={() => setDialog(null)} />
      )}

      {dialog?.type === "edit" && (
        <VehicleFormDialog
          vehicle={dialog.vehicle}
          onClose={() => setDialog(null)}
        />
      )}

      {dialog?.type === "status" && (
        <ChangeVehicleStatusDialog
          vehicle={dialog.vehicle}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
};
