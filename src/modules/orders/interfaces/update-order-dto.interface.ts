/** Optional fields can be cleared by sending null. */
export interface UpdateOrderDto {
  reference: string;
  address: string;
  city: string | null;
  weightKg: number;
  customerName: string | null;
  phone: string | null;
  notes: string | null;
}
