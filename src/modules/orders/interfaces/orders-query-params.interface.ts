import type { PaginationParams } from "@/common/interfaces/pagination-params.interface";
import type { GeocodingStatus } from "../enums/geocoding-status.enum";

export interface OrdersQueryParams extends PaginationParams {
  deliveryDate?: string;
  geocodingStatus?: GeocodingStatus;
}
