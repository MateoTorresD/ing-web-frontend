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
import { useChangeVehicleStatusMutation } from "../hooks/use-change-vehicle-status-mutation";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

interface Props {
  vehicle: VehicleResponse;
  onClose: () => void;
}

export const ChangeVehicleStatusDialog = ({ vehicle, onClose }: Props) => {
  const { mutate: changeStatus, isPending } = useChangeVehicleStatusMutation();
  const willDeactivate = vehicle.isActive;

  const handleConfirm = () => {
    changeStatus(
      { uuid: vehicle.uuid, isActive: !vehicle.isActive },
      {
        onSuccess: () => {
          toast.success(
            willDeactivate ? "Vehículo desactivado" : "Vehículo activado",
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
            {willDeactivate ? "Desactivar vehículo" : "Activar vehículo"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {willDeactivate ? (
              <>
                El vehículo <strong>{vehicle.plate}</strong> dejará de estar
                disponible para nuevas planificaciones.
                {vehicle.driver && " Su conductor quedará libre para otro vehículo."}{" "}
                Puedes activarlo de nuevo más adelante.
              </>
            ) : (
              <>
                El vehículo <strong>{vehicle.plate}</strong> volverá a estar
                disponible, sin conductor asignado. Sus bodegas deben estar
                activas.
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
