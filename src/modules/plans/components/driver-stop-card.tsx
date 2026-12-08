import { MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { PlanStopResponse } from "../interfaces/plan-response.interface";

interface Props {
  stop: PlanStopResponse;
}

/** Opens Google Maps with the directions to the stop (free, no API key). */
const buildDirectionsUrl = (latitude: number, longitude: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

export const DriverStopCard = ({ stop }: Props) => {
  const { order } = stop;
  const hasLocation = order.latitude !== null && order.longitude !== null;

  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {stop.position}
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-medium">
              {order.address}
              {order.city && `, ${order.city}`}
            </p>
            <p className="text-sm text-muted-foreground">
              {order.reference} · {order.weightKg} kg
              {order.customerName && ` · ${order.customerName}`}
            </p>
            {order.notes && <p className="text-sm">{order.notes}</p>}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {hasLocation && (
            <Button
              variant="outline"
              size="sm"
              render={
                <a
                  href={buildDirectionsUrl(order.latitude!, order.longitude!)}
                  target="_blank"
                  rel="noreferrer"
                />
              }
            >
              <MapPin />
              Cómo llegar
            </Button>
          )}
          {order.phone && (
            <Button
              variant="outline"
              size="sm"
              render={<a href={`tel:${order.phone}`} />}
            >
              <Phone />
              {order.phone}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
