import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField as Field } from "@/common/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";
import {
  warehouseFormSchema,
  type WarehouseFormValues,
} from "../schemas/warehouse-form.schema";

interface Props {
  warehouse?: WarehouseResponse;
  isPending: boolean;
  onSubmit: (values: WarehouseFormValues) => void;
  onCancel: () => void;
}

export const WarehouseForm = ({
  warehouse,
  isPending,
  onSubmit,
  onCancel,
}: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WarehouseFormValues>({
    resolver: zodResolver(warehouseFormSchema),
    defaultValues: {
      name: warehouse?.name ?? "",
      addressLine1: warehouse?.addressLine1 ?? "",
      addressLine2: warehouse?.addressLine2 ?? "",
      city: warehouse?.city ?? "",
      state: warehouse?.state ?? "",
      zipCode: warehouse?.zipCode ?? "",
      latitude: warehouse?.latitude?.toString() ?? "",
      longitude: warehouse?.longitude?.toString() ?? "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <Field id="name" label="Nombre" error={errors.name?.message}>
        <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
      </Field>

      <Field
        id="addressLine1"
        label="Dirección"
        error={errors.addressLine1?.message}
      >
        <Input
          id="addressLine1"
          aria-invalid={!!errors.addressLine1}
          {...register("addressLine1")}
        />
      </Field>

      <Field
        id="addressLine2"
        label="Dirección 2 (opcional)"
        error={errors.addressLine2?.message}
      >
        <Input
          id="addressLine2"
          aria-invalid={!!errors.addressLine2}
          {...register("addressLine2")}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field id="city" label="Ciudad" error={errors.city?.message}>
          <Input
            id="city"
            aria-invalid={!!errors.city}
            {...register("city")}
          />
        </Field>
        <Field id="state" label="Estado" error={errors.state?.message}>
          <Input
            id="state"
            aria-invalid={!!errors.state}
            {...register("state")}
          />
        </Field>
        <Field
          id="zipCode"
          label="Código postal (opcional)"
          error={errors.zipCode?.message}
        >
          <Input
            id="zipCode"
            aria-invalid={!!errors.zipCode}
            {...register("zipCode")}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          id="latitude"
          label="Latitud (opcional)"
          error={errors.latitude?.message}
        >
          <Input
            id="latitude"
            inputMode="decimal"
            placeholder="-0.1807"
            aria-invalid={!!errors.latitude}
            {...register("latitude")}
          />
        </Field>
        <Field
          id="longitude"
          label="Longitud (opcional)"
          error={errors.longitude?.message}
        >
          <Input
            id="longitude"
            inputMode="decimal"
            placeholder="-78.4678"
            aria-invalid={!!errors.longitude}
            {...register("longitude")}
          />
        </Field>
      </div>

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
