import { toast } from "sonner";

import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUpdateOrderMutation } from "../hooks/use-update-order-mutation";
import type { OrderResponse } from "../interfaces/order-response.interface";
import {
  parseWeight,
  type OrderFormValues,
} from "../schemas/order-form.schema";
import { OrderForm } from "./order-form";

interface Props {
  order: OrderResponse;
  onClose: () => void;
}

/** Empty optional fields are sent as null so the backend clears them. */
const emptyToNull = (value: string) => (value === "" ? null : value);

export const OrderFormDialog = ({ order, onClose }: Props) => {
  const { mutate: updateOrder, isPending } = useUpdateOrderMutation();

  const handleSubmit = (values: OrderFormValues) => {
    updateOrder(
      {
        uuid: order.uuid,
        dto: {
          reference: values.reference,
          address: values.address,
          city: emptyToNull(values.city),
          weightKg: parseWeight(values.weightKg),
          customerName: emptyToNull(values.customerName),
          phone: emptyToNull(values.phone),
          notes: emptyToNull(values.notes),
        },
      },
      {
        onSuccess: () => {
          toast.success("Pedido actualizado");
          onClose();
        },
        onError: (error) => toast.error(getApiErrorMessage(error)),
      },
    );
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Editar pedido</DialogTitle>
          <DialogDescription>
            Pedido {order.reference} del {order.deliveryDate}.
          </DialogDescription>
        </DialogHeader>
        <OrderForm
          order={order}
          isPending={isPending}
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </DialogContent>
    </Dialog>
  );
};
