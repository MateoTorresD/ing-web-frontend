import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { FormField as Field } from "@/common/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useActiveWarehousesQuery } from "@/modules/warehouses/hooks/use-active-warehouses-query";
import { useAvailableDriversQuery } from "../hooks/use-available-drivers-query";
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";
import {
  NO_DRIVER,
  vehicleFormSchema,
  type VehicleFormValues,
} from "../schemas/vehicle-form.schema";

interface Props {
  vehicle?: VehicleResponse;
  isPending: boolean;
  onSubmit: (values: VehicleFormValues) => void;
  onCancel: () => void;
}

interface Option {
  value: string;
  label: string;
}

interface OptionSelectProps {
  id: string;
  value: string;
  options: Option[];
  placeholder: string;
  invalid: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
}

const OptionSelect = ({
  id,
  value,
  options,
  placeholder,
  invalid,
  disabled,
  onChange,
}: OptionSelectProps) => (
  <Select
    items={options}
    value={value || null}
    onValueChange={(next) => onChange(next ?? "")}
    disabled={disabled}
  >
    <SelectTrigger id={id} className="w-full" aria-invalid={invalid}>
      <SelectValue placeholder={placeholder} />
    </SelectTrigger>
    <SelectContent>
      {options.map((option) => (
        <SelectItem key={option.value} value={option.value}>
          {option.label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);

export const VehicleForm = ({
  vehicle,
  isPending,
  onSubmit,
  onCancel,
}: Props) => {
  const {
    data: warehouses = [],
    isPending: isLoadingWarehouses,
    isError: isWarehousesError,
  } = useActiveWarehousesQuery();
  const {
    data: drivers = [],
    isPending: isLoadingDrivers,
    isError: isDriversError,
  } = useAvailableDriversQuery(vehicle?.uuid);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: {
      name: vehicle?.name ?? "",
      plate: vehicle?.plate ?? "",
      capacity: vehicle?.capacity.toString() ?? "",
      departureWarehouseUuid: vehicle?.departureWarehouse.uuid ?? "",
      arrivalWarehouseUuid: vehicle?.arrivalWarehouse.uuid ?? "",
      driverUuid: vehicle?.driver?.uuid ?? NO_DRIVER,
    },
  });

  // Only active warehouses are offered, but when editing, the vehicle's current
  // warehouses must stay selectable even if they were deactivated later.
  const warehouseOptions: Option[] = warehouses.map((w) => ({
    value: w.uuid,
    label: w.name,
  }));
  for (const current of [
    vehicle?.departureWarehouse,
    vehicle?.arrivalWarehouse,
  ]) {
    if (current && !warehouseOptions.some((o) => o.value === current.uuid)) {
      warehouseOptions.push({ value: current.uuid, label: current.name });
    }
  }

  const driverOptions: Option[] = [
    { value: NO_DRIVER, label: "Sin conductor" },
    ...drivers.map((d) => ({
      value: d.uuid,
      label: `${d.person.firstName} ${d.person.lastName} (${d.username})`,
    })),
  ];

  // The backend rejects a driver on an inactive vehicle.
  const isDriverDisabled = vehicle !== undefined && !vehicle.isActive;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="plate" label="Placa" error={errors.plate?.message}>
          <Input
            id="plate"
            placeholder="ABC-1234"
            autoComplete="off"
            aria-invalid={!!errors.plate}
            {...register("plate")}
          />
        </Field>
        <Field id="name" label="Nombre" error={errors.name?.message}>
          <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
        </Field>
      </div>

      <Field id="capacity" label="Capacidad" error={errors.capacity?.message}>
        <Input
          id="capacity"
          inputMode="decimal"
          placeholder="850.5"
          aria-invalid={!!errors.capacity}
          {...register("capacity")}
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          id="departureWarehouseUuid"
          label="Bodega de salida"
          error={errors.departureWarehouseUuid?.message}
        >
          <Controller
            name="departureWarehouseUuid"
            control={control}
            render={({ field }) => (
              <OptionSelect
                id="departureWarehouseUuid"
                value={field.value}
                options={warehouseOptions}
                placeholder={
                  isLoadingWarehouses ? "Cargando bodegas..." : "Selecciona"
                }
                invalid={!!errors.departureWarehouseUuid}
                disabled={isLoadingWarehouses || isWarehousesError}
                onChange={field.onChange}
              />
            )}
          />
        </Field>

        <Field
          id="arrivalWarehouseUuid"
          label="Bodega de llegada"
          error={errors.arrivalWarehouseUuid?.message}
        >
          <Controller
            name="arrivalWarehouseUuid"
            control={control}
            render={({ field }) => (
              <OptionSelect
                id="arrivalWarehouseUuid"
                value={field.value}
                options={warehouseOptions}
                placeholder={
                  isLoadingWarehouses ? "Cargando bodegas..." : "Selecciona"
                }
                invalid={!!errors.arrivalWarehouseUuid}
                disabled={isLoadingWarehouses || isWarehousesError}
                onChange={field.onChange}
              />
            )}
          />
        </Field>
      </div>
      {isWarehousesError && (
        <p className="text-sm text-destructive">
          No se pudieron cargar las bodegas.
        </p>
      )}

      <Field
        id="driverUuid"
        label="Conductor (opcional)"
        error={errors.driverUuid?.message}
      >
        <Controller
          name="driverUuid"
          control={control}
          render={({ field }) => (
            <OptionSelect
              id="driverUuid"
              value={field.value}
              options={driverOptions}
              placeholder={
                isLoadingDrivers ? "Cargando conductores..." : "Sin conductor"
              }
              invalid={!!errors.driverUuid}
              disabled={isLoadingDrivers || isDriversError || isDriverDisabled}
              onChange={field.onChange}
            />
          )}
        />
        {isDriversError && (
          <p className="text-sm text-destructive">
            No se pudieron cargar los conductores.
          </p>
        )}
        {isDriverDisabled && (
          <p className="text-sm text-muted-foreground">
            Un vehículo inactivo no puede tener conductor.
          </p>
        )}
      </Field>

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
