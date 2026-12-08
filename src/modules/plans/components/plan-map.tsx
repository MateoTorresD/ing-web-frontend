import {
  AdvancedMarker,
  APIProvider,
  Map,
  Pin,
} from "@vis.gl/react-google-maps";
import { useMemo } from "react";

import type { PlanRouteResponse } from "../interfaces/plan-response.interface";
import { getRouteColor } from "../utils/route-colors";
import { FitBounds } from "./fit-bounds";
import { RoutePolyline } from "./route-polyline";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
// Quito: only used until the map fits the stops.
const DEFAULT_CENTER = { lat: -0.1807, lng: -78.4678 };

interface Props {
  routes: PlanRouteResponse[];
}

export const PlanMap = ({ routes }: Props) => {
  // Stops with their position on the route, ready to draw.
  const drawableRoutes = useMemo(
    () =>
      routes.map((route, index) => ({
        uuid: route.uuid,
        plate: route.vehicle.plate,
        color: getRouteColor(index),
        stops: route.stops.flatMap((stop) =>
          stop.order.latitude !== null && stop.order.longitude !== null
            ? [
                {
                  position: stop.position,
                  reference: stop.order.reference,
                  point: {
                    lat: stop.order.latitude,
                    lng: stop.order.longitude,
                  },
                },
              ]
            : [],
        ),
      })),
    [routes],
  );

  const allPoints = useMemo(
    () => drawableRoutes.flatMap((route) => route.stops.map((s) => s.point)),
    [drawableRoutes],
  );

  if (!API_KEY) {
    return (
      <p className="text-sm text-muted-foreground">
        El mapa no está disponible: falta VITE_GOOGLE_MAPS_API_KEY en el .env
        del frontend.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-4 text-sm">
        {drawableRoutes.map((route) => (
          <span key={route.uuid} className="flex items-center gap-2">
            <span
              className="size-3 rounded-full"
              style={{ backgroundColor: route.color }}
            />
            {route.plate}
          </span>
        ))}
      </div>

      <div className="h-96 overflow-hidden rounded-md border">
        <APIProvider apiKey={API_KEY}>
          {/* DEMO_MAP_ID is enough for development; use your own Map ID in production. */}
          <Map
            mapId="DEMO_MAP_ID"
            defaultCenter={DEFAULT_CENTER}
            defaultZoom={11}
            gestureHandling="cooperative"
            disableDefaultUI
            zoomControl
          >
            <FitBounds points={allPoints} />
            {drawableRoutes.map((route) => (
              <div key={route.uuid}>
                <RoutePolyline
                  path={route.stops.map((s) => s.point)}
                  color={route.color}
                />
                {route.stops.map((stop) => (
                  <AdvancedMarker
                    key={stop.position}
                    position={stop.point}
                    title={`${route.plate} · #${stop.position} · ${stop.reference}`}
                  >
                    <Pin
                      background={route.color}
                      borderColor={route.color}
                      glyphColor="#ffffff"
                      glyph={String(stop.position)}
                    />
                  </AdvancedMarker>
                ))}
              </div>
            ))}
          </Map>
        </APIProvider>
      </div>
    </div>
  );
};
