import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField } from "@/common/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { OrderResponse } from "../interfaces/order-response.interface";
import {
  orderFormSchema,
  type OrderFormValues,
} from "../schemas/order-form.schema";

interface Props {
  order: OrderResponse;
  isPending: boolean;
  onSubmit: (values: OrderFormValues) => void;
  onCancel: () => void;
}

export const OrderForm = ({ order, isPending, onSubmit, onCancel }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      reference: order.reference,
      address: order.address,
      city: order.city ?? "",
      weightKg: order.weightKg.toString(),
      customerName: order.customerName ?? "",
      phone: order.phone ?? "",
      notes: order.notes ?? "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="reference"
          label="Referencia"
          error={errors.reference?.message}
        >
          <Input
            id="reference"
            aria-invalid={!!errors.reference}
            {...register("reference")}
          />
        </FormField>
        <FormField
          id="weightKg"
          label="Peso (kg)"
          error={errors.weightKg?.message}
        >
          <Input
            id="weightKg"
            inputMode="decimal"
            aria-invalid={!!errors.weightKg}
            {...register("weightKg")}
          />
        </FormField>
      </div>

      <FormField id="address" label="Dirección" error={errors.address?.message}>
        <Input
          id="address"
          aria-invalid={!!errors.address}
          {...register("address")}
        />
      </FormField>

      <FormField
        id="city"
        label="Ciudad (opcional)"
        error={errors.city?.message}
      >
        <Input id="city" aria-invalid={!!errors.city} {...register("city")} />
      </FormField>
      <p className="-mt-2 text-sm text-muted-foreground">
        Si cambias la dirección o la ciudad, el pedido vuelve a "Pendiente" y
        hay que ubicarlo de nuevo.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id="customerName"
          label="Cliente (opcional)"
          error={errors.customerName?.message}
        >
          <Input
            id="customerName"
            aria-invalid={!!errors.customerName}
            {...register("customerName")}
          />
        </FormField>
        <FormField
          id="phone"
          label="Teléfono (opcional)"
          error={errors.phone?.message}
        >
          <Input
            id="phone"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </FormField>
      </div>

      <FormField
        id="notes"
        label="Notas (opcional)"
        error={errors.notes?.message}
      >
        <Input
          id="notes"
          aria-invalid={!!errors.notes}
          {...register("notes")}
        />
      </FormField>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Guardando..." : "Guardar"}
        </Button>
      </div>
    </form>
  );
};
