import { isAxiosError } from "axios";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";

const NO_VEHICLE = "You have no vehicle assigned";

/** The 404 answers of the backend are normal cases: show them in Spanish. */
export const getMyRouteMessage = (error: unknown): string => {
  if (isAxiosError<{ message?: string }>(error) && error.response?.status === 404) {
    return error.response.data?.message === NO_VEHICLE
      ? "No tienes un vehículo asignado. Habla con el administrador."
      : "No tienes una ruta para esta fecha.";
  }

  return getApiErrorMessage(error);
};
