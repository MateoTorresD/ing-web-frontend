import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PlanRouteResponse } from "../interfaces/plan-response.interface";

interface Props {
  route: PlanRouteResponse;
  color: string;
}

export const PlanRouteCard = ({ route, color }: Props) => {
  const { vehicle } = route;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span
            className="size-3 rounded-full"
            style={{ backgroundColor: color }}
          />
          {vehicle.plate} · {vehicle.name}
        </CardTitle>
        <CardDescription>
          {route.stops.length} paradas · {route.distanceKm} km · Carga{" "}
          {route.loadKg} de {vehicle.capacity} kg
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">#</TableHead>
              <TableHead>Referencia</TableHead>
              <TableHead>Dirección</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead className="text-right">Peso (kg)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {route.stops.map((stop) => (
              <TableRow key={stop.position}>
                <TableCell>{stop.position}</TableCell>
                <TableCell className="font-medium">
                  {stop.order.reference}
                </TableCell>
                <TableCell>
                  {stop.order.address}
                  {stop.order.city && `, ${stop.order.city}`}
                </TableCell>
                <TableCell>{stop.order.customerName ?? "-"}</TableCell>
                <TableCell className="text-right">
                  {stop.order.weightKg}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
