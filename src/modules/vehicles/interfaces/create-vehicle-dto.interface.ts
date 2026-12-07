export interface CreateVehicleDto {
  name: string;
  plate: string;
  capacity: number;
  departureWarehouseUuid: string;
  arrivalWarehouseUuid: string;
  driverUuid?: string;
}
