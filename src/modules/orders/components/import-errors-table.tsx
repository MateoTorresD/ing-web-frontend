import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FIELD_LABELS } from "../constants/order-import-fields";
import type { ImportErrorsResponse } from "../interfaces/import-orders.interface";

interface Props {
  result: ImportErrorsResponse;
}

export const ImportErrorsTable = ({ result }: Props) => (
  <div className="flex flex-col gap-2">
    <p className="text-sm text-destructive">
      El archivo tiene {result.totalErrors} error(es). No se importó ningún
      pedido. Corrige el archivo y vuelve a subirlo.
      {result.totalErrors > result.errors.length &&
        ` Se muestran los primeros ${result.errors.length}.`}
    </p>
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-24">Fila</TableHead>
            <TableHead>Campo</TableHead>
            <TableHead>Problema</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {result.errors.map((error, index) => (
            <TableRow key={index}>
              <TableCell>{error.row}</TableCell>
              <TableCell>{FIELD_LABELS[error.field] ?? error.field}</TableCell>
              <TableCell>{error.message}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
);
