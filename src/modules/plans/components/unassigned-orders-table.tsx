import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PlanOrderResponse } from "../interfaces/plan-response.interface";

interface Props {
  orders: PlanOrderResponse[];
}

export const UnassignedOrdersTable = ({ orders }: Props) => (
  <section className="flex flex-col gap-2">
    <h2 className="text-lg font-medium text-destructive">
      Pedidos sin asignar ({orders.length})
    </h2>
    <p className="text-sm text-muted-foreground">
      No caben en ningún vehículo disponible. Agrega vehículos con más
      capacidad o divide el pedido.
    </p>
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Referencia</TableHead>
            <TableHead>Dirección</TableHead>
            <TableHead className="text-right">Peso (kg)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.uuid}>
              <TableCell className="font-medium">{order.reference}</TableCell>
              <TableCell>
                {order.address}
                {order.city && `, ${order.city}`}
              </TableCell>
              <TableCell className="text-right">{order.weightKg}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </section>
);
