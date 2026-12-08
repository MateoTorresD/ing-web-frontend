import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

import { getApiErrorMessage } from "@/common/utils/get-api-error-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ColumnMappingForm } from "../components/column-mapping-form";
import { ExcelPreviewTable } from "../components/excel-preview-table";
import { ImportErrorsTable } from "../components/import-errors-table";
import { IMPORT_FIELDS } from "../constants/order-import-fields";
import { useImportOrdersMutation } from "../hooks/use-import-orders-mutation";
import { usePreviewOrdersExcelMutation } from "../hooks/use-preview-orders-excel-mutation";
import type { ColumnMapping } from "../interfaces/column-mapping.interface";
import type { ExcelPreviewResponse } from "../interfaces/excel-preview-response.interface";
import type { ImportErrorsResponse } from "../interfaces/import-orders.interface";
import { getImportErrors } from "../utils/get-import-errors";
import {
  emptySelection,
  guessMapping,
  type MappingSelection,
} from "../utils/guess-column-mapping";

/** Converts the selects (text) into the mapping the backend expects. */
const toMapping = (selection: MappingSelection): ColumnMapping => {
  const mapping: Record<string, number> = {};
  for (const field of IMPORT_FIELDS) {
    if (selection[field.key] !== "") {
      mapping[field.key] = Number(selection[field.key]);
    }
  }
  return mapping as unknown as ColumnMapping;
};

/** Returns a message if the selection cannot be sent, otherwise null. */
const validateSelection = (selection: MappingSelection): string | null => {
  const missing = IMPORT_FIELDS.filter(
    (field) => field.required && selection[field.key] === "",
  );
  if (missing.length > 0) {
    return `Elige la columna de: ${missing.map((f) => f.label).join(", ")}.`;
  }

  const chosen = Object.values(selection).filter((value) => value !== "");
  if (new Set(chosen).size !== chosen.length) {
    return "Cada columna del Excel solo puede usarse para un campo.";
  }

  return null;
};

export const OrdersImportPage = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [preview, setPreview] = useState<ExcelPreviewResponse | null>(null);
  const [selection, setSelection] = useState<MappingSelection>(emptySelection);
  const [importErrors, setImportErrors] =
    useState<ImportErrorsResponse | null>(null);

  const { mutate: previewFile, isPending: isReading } =
    usePreviewOrdersExcelMutation();
  const { mutate: importOrders, isPending: isImporting } =
    useImportOrdersMutation();

  const selectionError = preview ? validateSelection(selection) : null;

  const handleFileChange = (next: File | null) => {
    setFile(next);
    // A different file needs a new preview and mapping.
    setPreview(null);
    setImportErrors(null);
  };

  const handleRead = () => {
    if (!file) return;

    previewFile(file, {
      onSuccess: (data) => {
        setPreview(data);
        setSelection(guessMapping(data.headers));
        setImportErrors(null);
      },
      onError: (error) => toast.error(getApiErrorMessage(error)),
    });
  };

  const handleImport = () => {
    if (!file || !preview || selectionError) return;

    importOrders(
      { file, deliveryDate, mapping: toMapping(selection) },
      {
        onSuccess: ({ imported }) => {
          toast.success(`${imported} pedidos importados`);
          navigate(`/orders?deliveryDate=${deliveryDate}`);
        },
        onError: (error) => {
          const rowErrors = getImportErrors(error);
          if (rowErrors) setImportErrors(rowErrors);
          else toast.error(getApiErrorMessage(error));
        },
      },
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Importar pedidos</h1>
        <Button variant="outline" render={<Link to="/orders" />}>
          Volver a pedidos
        </Button>
      </div>

      <section className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="file">Archivo Excel (.xlsx, máx. 5 MB)</Label>
          <Input
            id="file"
            type="file"
            accept=".xlsx"
            onChange={(event) =>
              handleFileChange(event.target.files?.[0] ?? null)
            }
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="deliveryDate">Fecha de entrega *</Label>
          <Input
            id="deliveryDate"
            type="date"
            value={deliveryDate}
            onChange={(event) => setDeliveryDate(event.target.value)}
          />
        </div>

        <Button onClick={handleRead} disabled={!file || isReading}>
          {isReading ? "Leyendo..." : "Leer archivo"}
        </Button>
      </section>

      {preview && (
        <>
          <ExcelPreviewTable preview={preview} />

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-medium">¿Qué columna es cada dato?</h2>
            <ColumnMappingForm
              headers={preview.headers}
              selection={selection}
              onChange={setSelection}
              disabled={isImporting}
            />
            {selectionError && (
              <p className="text-sm text-destructive">{selectionError}</p>
            )}
          </section>

          {importErrors && <ImportErrorsTable result={importErrors} />}

          <div className="flex justify-end">
            <Button
              onClick={handleImport}
              disabled={isImporting || !deliveryDate || selectionError !== null}
            >
              {isImporting
                ? "Importando..."
                : `Importar ${preview.totalRows} pedidos`}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
