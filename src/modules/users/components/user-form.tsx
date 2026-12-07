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
import { getRoleLabel } from "@/modules/roles/constants/role-labels";
import { useRolesQuery } from "@/modules/roles/hooks/use-roles-query";
import type { UserResponse } from "../interfaces/user-response.interface";
import {
  createUserFormSchema,
  editUserFormSchema,
  type UserFormValues,
} from "../schemas/user-form.schema";

interface Props {
  user?: UserResponse;
  isPending: boolean;
  onSubmit: (values: UserFormValues) => void;
  onCancel: () => void;
}

export const UserForm = ({ user, isPending, onSubmit, onCancel }: Props) => {
  const isEdit = user !== undefined;
  const {
    data: roles = [],
    isPending: isLoadingRoles,
    isError: isRolesError,
  } = useRolesQuery();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(isEdit ? editUserFormSchema : createUserFormSchema),
    defaultValues: {
      firstName: user?.person.firstName ?? "",
      middleName: user?.person.middleName ?? "",
      lastName: user?.person.lastName ?? "",
      username: user?.username ?? "",
      email: user?.email ?? "",
      roleUuid: user?.role.uuid ?? "",
      password: "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
    >
      <Field
        id="firstName"
        label="Nombre"
        error={errors.firstName?.message}
      >
        <Input
          id="firstName"
          aria-invalid={!!errors.firstName}
          {...register("firstName")}
        />
      </Field>

      <Field
        id="middleName"
        label="Segundo nombre (opcional)"
        error={errors.middleName?.message}
      >
        <Input
          id="middleName"
          aria-invalid={!!errors.middleName}
          {...register("middleName")}
        />
      </Field>

      <Field id="lastName" label="Apellido" error={errors.lastName?.message}>
        <Input
          id="lastName"
          aria-invalid={!!errors.lastName}
          {...register("lastName")}
        />
      </Field>

      <Field id="username" label="Usuario" error={errors.username?.message}>
        <Input
          id="username"
          autoComplete="off"
          aria-invalid={!!errors.username}
          {...register("username")}
        />
      </Field>

      <Field id="email" label="Correo electrónico" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="off"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
      </Field>

      <Field id="roleUuid" label="Rol" error={errors.roleUuid?.message}>
        <Controller
          name="roleUuid"
          control={control}
          render={({ field }) => (
            <Select
              items={roles.map((role) => ({
                value: role.uuid,
                label: getRoleLabel(role.name),
              }))}
              value={field.value || null}
              onValueChange={(value) => field.onChange(value ?? "")}
              disabled={isLoadingRoles || isRolesError}
            >
              <SelectTrigger
                id="roleUuid"
                className="w-full"
                aria-invalid={!!errors.roleUuid}
              >
                <SelectValue
                  placeholder={
                    isLoadingRoles ? "Cargando roles..." : "Selecciona un rol"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {roles.map((role) => (
                  <SelectItem key={role.uuid} value={role.uuid}>
                    {getRoleLabel(role.name)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {isRolesError && (
          <p className="text-sm text-destructive">No se pudieron cargar los roles.</p>
        )}
      </Field>

      {!isEdit && (
        <Field id="password" label="Contraseña" error={errors.password?.message}>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
        </Field>
      )}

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
