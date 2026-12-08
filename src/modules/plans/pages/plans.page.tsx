import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { PaginationControls } from "@/common/components/pagination-controls";
import { useClampPage } from "@/common/hooks/use-clamp-page";
import { usePageParam } from "@/common/hooks/use-page-param";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlansTable } from "../components/plans-table";
import { useCreatePlanMutation } from "../hooks/use-create-plan-mutation";
import { usePlansQuery } from "../hooks/use-plans-query";

const PAGE_SIZE = 10;

export const PlansPage = () => {
  const navigate = useNavigate();
  const { page, setPage } = usePageParam();
  const [deliveryDate, setDeliveryDate] = useState("");

  const { data, isPending, isError, error, isPlaceholderData } = usePlansQuery({
    page,
    limit: PAGE_SIZE,
  });
  const { mutate: createPlan, isPending: isCreating } =
    useCreatePlanMutation();

  useClampPage(page, data?.meta.totalPages, setPage);

  const handleCreate = () => {
    createPlan(deliveryDate, {
      onSuccess: (plan) => {
        toast.success("Plan creado: calculando las rutas");
        navigate(`/plans/${plan.uuid}`);
      },
      // The backend explains what is missing (pending orders, no vehicles...).
      onError: (err) => toast.error(getApiErrorMessage(err)),
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold">Planes de ruta</h1>

      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="deliveryDate">Fecha de entrega</Label>
          <Input
            id="deliveryDate"
            type="date"
            value={deliveryDate}
            onChange={(event) => setDeliveryDate(event.target.value)}
          />
        </div>
        <Button onClick={handleCreate} disabled={!deliveryDate || isCreating}>
          {isCreating ? "Creando..." : "Planificar"}
        </Button>
      </div>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {data && <PlansTable plans={data.data} />}

      {data && (
        <PaginationControls
          meta={data.meta}
          onPageChange={setPage}
          disabled={isPlaceholderData}
        />
      )}
    </div>
  );
};
