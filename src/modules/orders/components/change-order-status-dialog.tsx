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
import { useChangeOrderStatusMutation } from "../hooks/use-change-order-status-mutation";
import type { OrderResponse } from "../interfaces/order-response.interface";

interface Props {
  order: OrderResponse;
  onClose: () => void;
}

export const ChangeOrderStatusDialog = ({ order, onClose }: Props) => {
  const { mutate: changeStatus, isPending } = useChangeOrderStatusMutation();
  const willCancel = order.isActive;

  const handleConfirm = () => {
    changeStatus(
      { uuid: order.uuid, isActive: !order.isActive },
      {
        onSuccess: () => {
          toast.success(willCancel ? "Pedido cancelado" : "Pedido reactivado");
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
            {willCancel ? "Cancelar pedido" : "Reactivar pedido"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {willCancel ? (
              <>
                El pedido <strong>{order.reference}</strong> no se incluirá en
                las próximas planificaciones. Puedes reactivarlo más adelante.
              </>
            ) : (
              <>
                El pedido <strong>{order.reference}</strong> volverá a incluirse
                en las planificaciones.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Volver</AlertDialogCancel>
          <AlertDialogAction
            variant={willCancel ? "destructive" : "default"}
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending
              ? "Guardando..."
              : willCancel
                ? "Cancelar pedido"
                : "Reactivar"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
