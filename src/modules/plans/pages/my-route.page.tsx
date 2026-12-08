import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DriverStopCard } from "../components/driver-stop-card";
import { useMyRouteQuery } from "../hooks/use-my-route-query";
import { getMyRouteMessage } from "../utils/get-my-route-message";
import { todayLocal } from "../utils/today";

export const MyRoutePage = () => {
  const [deliveryDate, setDeliveryDate] = useState(todayLocal);
  const { data: route, isPending, isError, error } = useMyRouteQuery(deliveryDate);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold">Mi ruta</h1>

      <div className="flex flex-col gap-2">
        <Label htmlFor="deliveryDate">Fecha de entrega</Label>
        <Input
          id="deliveryDate"
          type="date"
          value={deliveryDate}
          onChange={(event) => setDeliveryDate(event.target.value)}
        />
      </div>

      {deliveryDate !== "" && isPending && (
        <p className="text-muted-foreground">Cargando...</p>
      )}

      {isError && (
        <p className="text-muted-foreground">{getMyRouteMessage(error)}</p>
      )}

      {route && (
        <>
          <p className="text-sm text-muted-foreground">
            {route.vehicle.plate} · {route.vehicle.name} · {route.stops.length}{" "}
            paradas · {route.distanceKm} km · Carga {route.loadKg} de{" "}
            {route.vehicle.capacity} kg
          </p>
          <div className="flex flex-col gap-3">
            {route.stops.map((stop) => (
              <DriverStopCard key={stop.position} stop={stop} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
