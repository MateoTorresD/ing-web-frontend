import { toast } from "sonner";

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
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { useChangeUserStatusMutation } from "../hooks/use-change-user-status-mutation";
import type { UserResponse } from "../interfaces/user-response.interface";

interface Props {
  user: UserResponse;
  onClose: () => void;
}

export const ChangeUserStatusDialog = ({ user, onClose }: Props) => {
  const { mutate: changeStatus, isPending } = useChangeUserStatusMutation();
  const willDeactivate = user.isActive;

  const handleConfirm = () => {
    changeStatus(
      { uuid: user.uuid, isActive: !user.isActive },
      {
        onSuccess: () => {
          toast.success(willDeactivate ? "Usuario desactivado" : "Usuario activado");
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
            {willDeactivate ? "Desactivar usuario" : "Activar usuario"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            <strong>{user.username}</strong>{" "}
            {willDeactivate
              ? "ya no podrá iniciar sesión. Puedes activar la cuenta de nuevo más adelante."
              : "podrá iniciar sesión de nuevo."}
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
