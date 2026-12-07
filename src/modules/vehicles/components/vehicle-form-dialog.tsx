import { toast } from "sonner";

import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCreateVehicleMutation } from "../hooks/use-create-vehicle-mutation";
import { useUpdateVehicleMutation } from "../hooks/use-update-vehicle-mutation";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";
import { NO_DRIVER, type VehicleFormValues } from "../schemas/vehicle-form.schema";
import { VehicleForm } from "./vehicle-form";

interface Props {
  vehicle?: VehicleResponse;
  onClose: () => void;
}

export const VehicleFormDialog = ({ vehicle, onClose }: Props) => {
  const isEdit = vehicle !== undefined;
  const { mutate: createVehicle, isPending: isCreating } =
    useCreateVehicleMutation();
  const { mutate: updateVehicle, isPending: isUpdating } =
    useUpdateVehicleMutation();

  const handleSubmit = (values: VehicleFormValues) => {
    const hasDriver = values.driverUuid !== NO_DRIVER;

    // The plate is sent as typed: the backend normalizes it to ABC-1234.
    const dto = {
      name: values.name,
      plate: values.plate,
      capacity: Number(values.capacity),
      departureWarehouseUuid: values.departureWarehouseUuid,
      arrivalWarehouseUuid: values.arrivalWarehouseUuid,
    };

    const options = {
      onSuccess: () => {
        toast.success(isEdit ? "Vehículo actualizado" : "Vehículo creado");
        onClose();
      },
      onError: (error: unknown) => toast.error(getApiErrorMessage(error)),
    };

    if (vehicle) {
      // On update, "no driver" is sent as null so the backend removes it.
      updateVehicle(
        {
          uuid: vehicle.uuid,
          dto: { ...dto, driverUuid: hasDriver ? values.driverUuid : null },
        },
        options,
      );
    } else {
      createVehicle(
        { ...dto, driverUuid: hasDriver ? values.driverUuid : undefined },
        options,
      );
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar vehículo" : "Nuevo vehículo"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Actualiza la información del vehículo."
              : "Completa la información para crear un vehículo."}
          </DialogDescription>
        </DialogHeader>
        <VehicleForm
          vehicle={vehicle}
          isPending={isCreating || isUpdating}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
};
