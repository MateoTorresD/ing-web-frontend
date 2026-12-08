import { Pencil, Power, PowerOff } from "lucide-react";

import { StatusBadge } from "@/common/components/status-badge";
import { Button } from "@/components/ui/button";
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
  onEdit: (warehouse: WarehouseResponse) => void;
  onToggleStatus: (warehouse: WarehouseResponse) => void;
}

const formatAddress = (w: WarehouseResponse) =>
  [w.addressLine1, w.addressLine2].filter(Boolean).join(", ");

const formatCoordinates = (w: WarehouseResponse) =>
  w.latitude !== null && w.longitude !== null
    ? `${w.latitude}, ${w.longitude}`
    : "-";

export const WarehousesTable = ({
  warehouses,
  onEdit,
  onToggleStatus,
}: Props) => {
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
          <TableHead>Status</TableHead>
          <TableHead className="w-24 text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {warehouses.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={8}
              className="text-center text-muted-foreground"
            >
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
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Editar ${warehouse.name}`}
                    onClick={() => onEdit(warehouse)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${warehouse.isActive ? "Desactivar" : "Activar"} ${warehouse.name}`}
                    onClick={() => onToggleStatus(warehouse)}
                  >
                    {warehouse.isActive ? <PowerOff /> : <Power />}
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
