import { z } from "zod";

const USERNAME_REGEX = /^[a-zA-Z0-9._-]{3,30}$/;

const sharedShape = {
  firstName: z.string().trim().min(1, "El nombre es obligatorio").max(100),
  middleName: z.string().trim().max(100).optional(),
  lastName: z.string().trim().min(1, "El apellido es obligatorio").max(100),
  username: z
    .string()
    .regex(
      USERNAME_REGEX,
      "De 3 a 30 caracteres: letras, números, punto, guion bajo o guion",
    ),
  email: z
    .string()
    .trim()
    .pipe(z.email("Correo electrónico inválido"))
    .pipe(z.string().max(255)),
  roleUuid: z.uuid("Selecciona un rol"),
};

export const createUserFormSchema = z.object({
  ...sharedShape,
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(128, "La contraseña debe tener como máximo 128 caracteres"),
});

// Password is not editable (the backend omits it in UpdateUserDto); the field
// stays in the type so both schemas share the same form values.
export const editUserFormSchema = z.object({
  ...sharedShape,
  password: z.string(),
});

export type UserFormValues = z.infer<typeof createUserFormSchema>;
