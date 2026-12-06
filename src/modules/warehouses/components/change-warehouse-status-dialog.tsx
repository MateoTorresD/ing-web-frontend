import { toast } from "sonner";

import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useChangeWarehouseStatusMutation } from "../hooks/use-change-warehouse-status-mutation";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

interface Props {
  warehouse: WarehouseResponse;
  onClose: () => void;
}

export const ChangeWarehouseStatusDialog = ({ warehouse, onClose }: Props) => {
  const { mutate: changeStatus, isPending } =
    useChangeWarehouseStatusMutation();
  const willDeactivate = warehouse.isActive;

  const handleConfirm = () => {
    changeStatus(
      { uuid: warehouse.uuid, isActive: !warehouse.isActive },
      {
        onSuccess: () => {
          toast.success(
            willDeactivate ? "Bodega desactivada" : "Bodega activada",
          );
          onClose();
        },
        onError: (error) => toast.error(getApiErrorMessage(error)),
      },
    );
  };

  return (
    <AlertDialog open onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {willDeactivate ? "Desactivar bodega" : "Activar bodega"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {willDeactivate ? (
              <>
                La bodega <strong>{warehouse.name}</strong> dejará de estar
                disponible para nuevas asignaciones. Puedes activarla de nuevo
                más adelante.
              </>
            ) : (
              <>
                La bodega <strong>{warehouse.name}</strong> volverá a estar
                disponible.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant={willDeactivate ? "destructive" : "default"}
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending
              ? "Guardando..."
              : willDeactivate
                ? "Desactivar"
                : "Activar"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
