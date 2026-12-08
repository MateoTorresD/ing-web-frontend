import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { toast } from "sonner";

import { PaginationControls } from "@/common/components/pagination-controls";
import { useClampPage } from "@/common/hooks/use-clamp-page";
import { usePageParam } from "@/common/hooks/use-page-param";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChangeOrderStatusDialog } from "../components/change-order-status-dialog";
import { OrderFormDialog } from "../components/order-form-dialog";
import { OrdersTable } from "../components/orders-table";
import { GeocodingStatus } from "../enums/geocoding-status.enum";
import { useGeocodeOrdersMutation } from "../hooks/use-geocode-orders-mutation";
import { useOrdersQuery } from "../hooks/use-orders-query";
import type { OrderResponse } from "../interfaces/order-response.interface";

const PAGE_SIZE = 10;

type DialogState =
  | { type: "edit"; order: OrderResponse }
  | { type: "status"; order: OrderResponse }
  | null;
const ALL = "ALL";

const STATUS_OPTIONS = [
  { value: ALL, label: "Todas" },
  { value: GeocodingStatus.PENDING, label: "Pendiente" },
  { value: GeocodingStatus.OK, label: "Ubicado" },
  { value: GeocodingStatus.FAILED, label: "No encontrado" },
];

const isGeocodingStatus = (value: string | null): value is GeocodingStatus =>
  Object.values(GeocodingStatus).includes(value as GeocodingStatus);

export const OrdersPage = () => {
  const { page, setPage } = usePageParam();
  const [searchParams, setSearchParams] = useSearchParams();
  const [dialog, setDialog] = useState<DialogState>(null);

  // Filters live in the URL so the view can be shared and survives a reload.
  const deliveryDate = searchParams.get("deliveryDate") ?? "";
  const statusParam = searchParams.get("geocodingStatus");
  const geocodingStatus = isGeocodingStatus(statusParam)
    ? statusParam
    : undefined;

  const setFilter = (key: string, value: string) => {
    setSearchParams((prev) => {
      if (value) prev.set(key, value);
      else prev.delete(key);
      prev.set("page", "1");
      return prev;
    });
  };

  const { data, isPending, isError, error, isPlaceholderData } = useOrdersQuery(
    {
      page,
      limit: PAGE_SIZE,
      deliveryDate: deliveryDate || undefined,
      geocodingStatus,
    },
  );

  useClampPage(page, data?.meta.totalPages, setPage);

  const { mutate: geocodeOrders, isPending: isGeocoding } =
    useGeocodeOrdersMutation();

  const handleGeocode = () => {
    geocodeOrders(deliveryDate || undefined, {
      onSuccess: (result) => {
        if (result.processed === 0 && !result.stoppedByProviderError) {
          toast.info("No hay pedidos pendientes de ubicar");
          return;
        }

        const summary = `${result.ok} ubicados, ${result.failed} no encontrados`;
        if (result.stoppedByProviderError) {
          toast.warning(
            `${summary}. Google dejó de responder (cuota o clave): quedan ${result.remaining} pendientes, inténtalo más tarde.`,
          );
        } else {
          toast.success(summary);
        }
      },
      onError: (error) => toast.error(getApiErrorMessage(error)),
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pedidos</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleGeocode}
            disabled={isGeocoding}
          >
            {isGeocoding ? "Ubicando..." : "Ubicar pendientes"}
          </Button>
          <Button render={<Link to="/orders/import" />}>Importar Excel</Button>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="deliveryDate">Fecha de entrega</Label>
          <Input
            id="deliveryDate"
            type="date"
            value={deliveryDate}
            onChange={(event) => setFilter("deliveryDate", event.target.value)}
          />
        </div>

        <div className="flex w-48 flex-col gap-2">
          <Label htmlFor="geocodingStatus">Ubicación</Label>
          <Select
            items={STATUS_OPTIONS}
            value={geocodingStatus ?? ALL}
            onValueChange={(next) =>
              setFilter("geocodingStatus", next && next !== ALL ? next : "")
            }
          >
            <SelectTrigger id="geocodingStatus" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {data && (
        <OrdersTable
          orders={data.data}
          onEdit={(order) => setDialog({ type: "edit", order })}
          onToggleStatus={(order) => setDialog({ type: "status", order })}
        />
      )}

      {data && (
        <PaginationControls
          meta={data.meta}
          onPageChange={setPage}
          disabled={isPlaceholderData}
        />
      )}

      {dialog?.type === "edit" && (
        <OrderFormDialog order={dialog.order} onClose={() => setDialog(null)} />
      )}

      {dialog?.type === "status" && (
        <ChangeOrderStatusDialog
          order={dialog.order}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
};
