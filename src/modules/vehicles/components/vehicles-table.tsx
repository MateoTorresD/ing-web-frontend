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
import type { VehicleResponse } from "../interfaces/vehicle-response.interface";

interface Props {
  vehicles: VehicleResponse[];
  onEdit: (vehicle: VehicleResponse) => void;
  onToggleStatus: (vehicle: VehicleResponse) => void;
}

const formatDriver = ({ driver }: VehicleResponse) => {
  if (!driver) return "Sin conductor";

  const { firstName, lastName } = driver.person;
  return `${firstName} ${lastName}`;
};

export const VehiclesTable = ({ vehicles, onEdit, onToggleStatus }: Props) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Placa</TableHead>
          <TableHead>Nombre</TableHead>
          <TableHead>Capacidad</TableHead>
          <TableHead>Bodega de salida</TableHead>
          <TableHead>Bodega de llegada</TableHead>
          <TableHead>Conductor</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="w-24 text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vehicles.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={8}
              className="text-center text-muted-foreground"
            >
              No hay vehículos registrados.
            </TableCell>
          </TableRow>
        ) : (
          vehicles.map((vehicle) => (
            <TableRow key={vehicle.uuid}>
              <TableCell className="font-medium">{vehicle.plate}</TableCell>
              <TableCell>{vehicle.name}</TableCell>
              <TableCell>{vehicle.capacity}</TableCell>
              <TableCell>{vehicle.departureWarehouse.name}</TableCell>
              <TableCell>{vehicle.arrivalWarehouse.name}</TableCell>
              <TableCell>{formatDriver(vehicle)}</TableCell>
              <TableCell>
                <StatusBadge isActive={vehicle.isActive} />
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Editar ${vehicle.plate}`}
                    onClick={() => onEdit(vehicle)}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`${vehicle.isActive ? "Desactivar" : "Activar"} ${vehicle.plate}`}
                    onClick={() => onToggleStatus(vehicle)}
                  >
                    {vehicle.isActive ? <PowerOff /> : <Power />}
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
