/** Excel column position (starting at 0) for each order field. */
export interface ColumnMapping {
  address: number;
  weightKg: number;
  reference?: number;
  city?: number;
  customerName?: number;
  phone?: number;
  notes?: number;
}
