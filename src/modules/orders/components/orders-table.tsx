import { Pencil, Power, PowerOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { OrderResponse } from "../interfaces/order-response.interface";
import { GeocodingBadge } from "./geocoding-badge";

interface Props {
  orders: OrderResponse[];
  onEdit: (order: OrderResponse) => void;
  onToggleStatus: (order: OrderResponse) => void;
}

export const OrdersTable = ({ orders, onEdit, onToggleStatus }: Props) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Fecha</TableHead>
          <TableHead>Referencia</TableHead>
          <TableHead>Dirección</TableHead>
          <TableHead>Ciudad</TableHead>
          <TableHead className="text-right">Peso (kg)</TableHead>
          <TableHead>Ubicación</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="w-24 text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={8}
              className="text-center text-muted-foreground"
            >
              No hay pedidos para mostrar.
            </TableCell>
          </TableRow>
        ) : (
          orders.map((order) => (
            <TableRow
              key={order.uuid}
              className={order.isActive ? undefined : "opacity-60"}
            >
              <TableCell>{order.deliveryDate}</TableCell>
              <TableCell className="font-medium">{order.reference}</TableCell>
              <TableCell>{order.address}</TableCell>
              <TableCell>{order.city ?? "-"}</TableCell>
              <TableCell className="text-right">{order.weightKg}</TableCell>
              <TableCell>
                <GeocodingBadge status={order.geocodingStatus} />
              </TableCell>
              <TableCell>{order.isActive ? "Activo" : "Cancelado"}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Editar ${order.reference}`}
                    onClick={() => onEdit(order)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${order.isActive ? "Cancelar" : "Reactivar"} ${order.reference}`}
                    onClick={() => onToggleStatus(order)}
                  >
                    {order.isActive ? <PowerOff /> : <Power />}
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
