import { Link, useParams } from "react-router";

import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { Button } from "@/components/ui/button";
import { PlanMap } from "../components/plan-map";
import { PlanRouteCard } from "../components/plan-route-card";
import { PlanStatusBadge } from "../components/plan-status-badge";
import { UnassignedOrdersTable } from "../components/unassigned-orders-table";
import { PlanStatus } from "../enums/plan-status.enum";
import { usePlanQuery } from "../hooks/use-plan-query";
import { isPlanActive } from "../utils/is-plan-active";
import { getRouteColor } from "../utils/route-colors";

export const PlanDetailPage = () => {
  const { uuid = "" } = useParams();
  const { data: plan, isPending, isError, error } = usePlanQuery(uuid);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">
          Plan {plan ? `del ${plan.deliveryDate}` : ""}
        </h1>
        <Button variant="outline" render={<Link to="/plans" />}>
          Volver a planes
        </Button>
      </div>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {plan && (
        <>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <PlanStatusBadge status={plan.status} />
            {plan.totalDistanceKm !== null && (
              <span>Distancia total: {plan.totalDistanceKm} km</span>
            )}
            {plan.distanceSource === "HAVERSINE" && (
              <span className="text-muted-foreground">
                Distancias en línea recta (estimadas, no por calles)
              </span>
            )}
          </div>

          {isPlanActive(plan.status) && (
            <p className="text-muted-foreground">
              Calculando las rutas. Esta pantalla se actualiza sola; con muchos
              pedidos puede tardar unos minutos.
            </p>
          )}

          {plan.status === PlanStatus.FAILED && (
            <p className="text-destructive">
              {plan.errorMessage ?? "El plan no se pudo calcular."}
            </p>
          )}

          {plan.status === PlanStatus.DONE && (
            <>
              {plan.routes.length === 0 && (
                <p className="text-muted-foreground">
                  Ningún pedido pudo asignarse a un vehículo.
                </p>
              )}
              {plan.routes.length > 0 && <PlanMap routes={plan.routes} />}
              {plan.routes.map((route, index) => (
                <PlanRouteCard
                  key={route.uuid}
                  route={route}
                  color={getRouteColor(index)}
                />
              ))}
              {plan.unassignedOrders.length > 0 && (
                <UnassignedOrdersTable orders={plan.unassignedOrders} />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};
