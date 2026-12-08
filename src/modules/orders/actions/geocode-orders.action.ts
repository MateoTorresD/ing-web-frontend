import { api } from "@/api/api";
import type { GeocodeOrdersResponse } from "../interfaces/geocode-orders.interface";

// Safety limit: each call handles up to 200 orders.
const MAX_CALLS = 50;

/**
 * Geocodes the pending orders. The backend works in batches, so it is called
 * again until nothing is pending, or Google stops answering.
 */
export const geocodeOrdersAction = async (
  deliveryDate?: string,
): Promise<GeocodeOrdersResponse> => {
  const total: GeocodeOrdersResponse = {
    processed: 0,
    ok: 0,
    failed: 0,
    remaining: 0,
    stoppedByProviderError: false,
  };

  for (let call = 0; call < MAX_CALLS; call++) {
    const { data } = await api.post<GeocodeOrdersResponse>(
      "/orders/geocoding",
      deliveryDate ? { deliveryDate } : {},
    );

    total.processed += data.processed;
    total.ok += data.ok;
    total.failed += data.failed;
    total.remaining = data.remaining;
    total.stoppedByProviderError = data.stoppedByProviderError;

    // Nothing left, Google failed, or no progress: stop.
    if (data.remaining === 0 || data.stoppedByProviderError) break;
    if (data.processed === 0) break;
  }

  return total;
};
