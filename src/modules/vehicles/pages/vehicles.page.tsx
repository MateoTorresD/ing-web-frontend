import { PaginationControls } from "@/common/components/pagination-controls";
import { useClampPage } from "@/common/hooks/use-clamp-page";
import { usePageParam } from "@/common/hooks/use-page-param";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { VehiclesTable } from "../components/vehicles-table";
import { useVehiclesQuery } from "../hooks/use-vehicles-query";

const PAGE_SIZE = 10;

export const VehiclesPage = () => {
  const { page, setPage } = usePageParam();

  const { data, isPending, isError, error, isPlaceholderData } =
    useVehiclesQuery({ page, limit: PAGE_SIZE });

  useClampPage(page, data?.meta.totalPages, setPage);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold">Vehículos</h1>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {data && <VehiclesTable vehicles={data.data} />}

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
