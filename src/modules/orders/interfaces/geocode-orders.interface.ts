export interface GeocodeOrdersResponse {
  /** Orders processed in this call. */
  processed: number;
  ok: number;
  failed: number;
  /** Orders still pending for the same filter. */
  remaining: number;
  /** true when Google had a temporary problem and the run stopped. */
  stoppedByProviderError: boolean;
}
