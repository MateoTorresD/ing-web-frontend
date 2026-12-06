import { PaginationControls } from "@/common/components/pagination-controls";
import { useClampPage } from "@/common/hooks/use-clamp-page";
import { usePageParam } from "@/common/hooks/use-page-param";
import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { WarehousesTable } from "../components/warehouses-table";
import { useWarehousesQuery } from "../hooks/use-warehouses-query";

const PAGE_SIZE = 10;

export const WarehousesPage = () => {
  const { page, setPage } = usePageParam();

  const { data, isPending, isError, error, isPlaceholderData } =
    useWarehousesQuery({ page, limit: PAGE_SIZE });

  useClampPage(page, data?.meta.totalPages, setPage);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-semibold">Bodegas</h1>

      {isPending && <p className="text-muted-foreground">Cargando...</p>}

      {isError && (
        <p className="text-destructive">{getApiErrorMessage(error)}</p>
      )}

      {data && <WarehousesTable warehouses={data.data} />}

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
