import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IMPORT_FIELDS } from "../constants/order-import-fields";
import type { ExcelPreviewResponse } from "../interfaces/excel-preview-response.interface";
import type { MappingSelection } from "../utils/guess-column-mapping";

const NOT_USED = "NOT_USED";

interface Props {
  headers: ExcelPreviewResponse["headers"];
  selection: MappingSelection;
  onChange: (selection: MappingSelection) => void;
  disabled?: boolean;
}

export const ColumnMappingForm = ({
  headers,
  selection,
  onChange,
  disabled,
}: Props) => {
  const columnOptions = headers.map((header) => ({
    value: String(header.index),
    label: header.name || `Columna ${header.index + 1}`,
  }));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {IMPORT_FIELDS.map((field) => {
        // Optional fields can be left without a column.
        const options = field.required
          ? columnOptions
          : [{ value: NOT_USED, label: "No usar" }, ...columnOptions];

        return (
          <div key={field.key} className="flex flex-col gap-2">
            <Label htmlFor={`map-${field.key}`}>
              {field.label}
              {field.required && " *"}
            </Label>
            <Select
              items={options}
              value={selection[field.key] || (field.required ? null : NOT_USED)}
              onValueChange={(next) =>
                onChange({
                  ...selection,
                  [field.key]: !next || next === NOT_USED ? "" : next,
                })
              }
              disabled={disabled}
            >
              <SelectTrigger id={`map-${field.key}`} className="w-full">
                <SelectValue placeholder="Elige una columna" />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
      })}
    </div>
  );
};
