import { StatusBadge } from "@/common/components/status-badge";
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
}

const formatDriver = ({ driver }: VehicleResponse) => {
  if (!driver) return "Sin conductor";

  const { firstName, lastName } = driver.person;
  return `${firstName} ${lastName}`;
};

export const VehiclesTable = ({ vehicles }: Props) => {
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
          <TableHead>Situación</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vehicles.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center text-muted-foreground">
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
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
