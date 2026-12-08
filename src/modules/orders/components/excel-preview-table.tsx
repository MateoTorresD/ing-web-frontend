import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { ExcelPreviewResponse } from "../interfaces/excel-preview-response.interface";

interface Props {
  preview: ExcelPreviewResponse;
}

export const ExcelPreviewTable = ({ preview }: Props) => (
  <div className="flex flex-col gap-2">
    <p className="text-sm text-muted-foreground">
      Hoja "{preview.sheetName}": {preview.totalRows} filas. Se muestran las
      primeras {preview.rows.length}.
    </p>
    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {preview.headers.map((header) => (
              <TableHead key={header.index}>{header.name || "(vacía)"}</TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {preview.rows.map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {preview.headers.map((header) => (
                <TableCell key={header.index}>{row[header.index]}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
);
