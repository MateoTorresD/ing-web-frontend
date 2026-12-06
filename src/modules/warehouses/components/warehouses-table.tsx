import { StatusBadge } from "@/common/components/status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { WarehouseResponse } from "../interfaces/warehouse-response.interface";

interface Props {
  warehouses: WarehouseResponse[];
}

const formatAddress = (w: WarehouseResponse) =>
  [w.addressLine1, w.addressLine2].filter(Boolean).join(", ");

const formatCoordinates = (w: WarehouseResponse) =>
  w.latitude !== null && w.longitude !== null
    ? `${w.latitude}, ${w.longitude}`
    : "-";

export const WarehousesTable = ({ warehouses }: Props) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nombre</TableHead>
          <TableHead>Dirección</TableHead>
          <TableHead>Ciudad</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead>Código postal</TableHead>
          <TableHead>Coordenadas</TableHead>
          <TableHead>Situación</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {warehouses.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center text-muted-foreground">
              No hay bodegas registradas.
            </TableCell>
          </TableRow>
        ) : (
          warehouses.map((warehouse) => (
            <TableRow key={warehouse.uuid}>
              <TableCell className="font-medium">{warehouse.name}</TableCell>
              <TableCell>{formatAddress(warehouse)}</TableCell>
              <TableCell>{warehouse.city}</TableCell>
              <TableCell>{warehouse.state}</TableCell>
              <TableCell>{warehouse.zipCode ?? "-"}</TableCell>
              <TableCell>{formatCoordinates(warehouse)}</TableCell>
              <TableCell>
                <StatusBadge isActive={warehouse.isActive} />
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
