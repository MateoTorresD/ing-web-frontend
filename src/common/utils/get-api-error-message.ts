import { isAxiosError } from "axios";

const FALLBACK_MESSAGE = "Error inesperado. Inténtalo de nuevo más tarde.";

export const getApiErrorMessage = (error: unknown): string => {
  if (!isAxiosError<{ message?: string | string[] }>(error)) {
    return FALLBACK_MESSAGE;
  }

  if (!error.response) {
    return "No se pudo conectar con el servidor.";
  }

  const message = error.response.data?.message;

  if (Array.isArray(message)) return message.join(". ");

  return message ?? FALLBACK_MESSAGE;
};
