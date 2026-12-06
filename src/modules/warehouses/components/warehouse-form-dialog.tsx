import { toast } from "sonner";

import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCreateWarehouseMutation } from "../hooks/use-create-warehouse-mutation";
import { useUpdateWarehouseMutation } from "../hooks/use-update-warehouse-mutation";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";
import type { WarehouseFormValues } from "../schemas/warehouse-form.schema";
import { WarehouseForm } from "./warehouse-form";

interface Props {
  warehouse?: WarehouseResponse;
  onClose: () => void;
}

export const WarehouseFormDialog = ({ warehouse, onClose }: Props) => {
  const isEdit = warehouse !== undefined;
  const { mutate: createWarehouse, isPending: isCreating } =
    useCreateWarehouseMutation();
  const { mutate: updateWarehouse, isPending: isUpdating } =
    useUpdateWarehouseMutation();

  const handleSubmit = (values: WarehouseFormValues) => {
    const hasCoordinates = values.latitude !== "" && values.longitude !== "";
    const latitude = hasCoordinates ? Number(values.latitude) : undefined;
    const longitude = hasCoordinates ? Number(values.longitude) : undefined;

    const options = {
      onSuccess: () => {
        toast.success(isEdit ? "Bodega actualizada" : "Bodega creada");
        onClose();
      },
      onError: (error: unknown) => toast.error(getApiErrorMessage(error)),
    };

    if (warehouse) {
      // On update an empty value is sent as null so the backend clears it.
      updateWarehouse(
        {
          uuid: warehouse.uuid,
          dto: {
            name: values.name,
            addressLine1: values.addressLine1,
            addressLine2: values.addressLine2 || null,
            city: values.city,
            state: values.state,
            zipCode: values.zipCode || null,
            latitude: latitude ?? null,
            longitude: longitude ?? null,
          },
        },
        options,
      );
    } else {
      // On create an empty value is simply omitted.
      createWarehouse(
        {
          name: values.name,
          addressLine1: values.addressLine1,
          addressLine2: values.addressLine2 || undefined,
          city: values.city,
          state: values.state,
          zipCode: values.zipCode || undefined,
          latitude,
          longitude,
        },
        options,
      );
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar bodega" : "Nueva bodega"}</DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Actualiza la información de la bodega."
              : "Completa la información para crear una bodega."}
          </DialogDescription>
        </DialogHeader>
        <WarehouseForm
          warehouse={warehouse}
          isPending={isCreating || isUpdating}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
};
