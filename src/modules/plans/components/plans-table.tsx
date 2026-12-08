import { Link } from "react-router";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PlanSummaryResponse } from "../interfaces/plan-response.interface";
import { PlanStatusBadge } from "./plan-status-badge";

interface Props {
  plans: PlanSummaryResponse[];
}

const SOURCE_LABELS: Record<string, string> = {
  GOOGLE: "Google (rutas reales)",
  HAVERSINE: "Línea recta (estimado)",
};

export const PlansTable = ({ plans }: Props) => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Fecha de entrega</TableHead>
        <TableHead>Estado</TableHead>
        <TableHead>Distancias</TableHead>
        <TableHead className="text-right">Total (km)</TableHead>
        <TableHead>Creado</TableHead>
        <TableHead className="w-24 text-right">Detalle</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {plans.length === 0 ? (
        <TableRow>
          <TableCell colSpan={6} className="text-center text-muted-foreground">
            Aún no hay planes.
          </TableCell>
        </TableRow>
      ) : (
        plans.map((plan) => (
          <TableRow key={plan.uuid}>
            <TableCell className="font-medium">{plan.deliveryDate}</TableCell>
            <TableCell>
              <PlanStatusBadge status={plan.status} />
            </TableCell>
            <TableCell>
              {plan.distanceSource
                ? (SOURCE_LABELS[plan.distanceSource] ?? plan.distanceSource)
                : "-"}
            </TableCell>
            <TableCell className="text-right">
              {plan.totalDistanceKm ?? "-"}
            </TableCell>
            <TableCell>{new Date(plan.createdAt).toLocaleString("es-EC")}</TableCell>
            <TableCell className="text-right">
              <Button
                variant="outline"
                size="sm"
                render={<Link to={`/plans/${plan.uuid}`} />}
              >
                Ver
              </Button>
            </TableCell>
          </TableRow>
        ))
      )}
    </TableBody>
  </Table>
);
