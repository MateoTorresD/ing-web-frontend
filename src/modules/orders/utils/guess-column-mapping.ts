import { IMPORT_FIELDS, type ImportFieldKey } from "../constants/order-import-fields";

/** "" = column not chosen. Values are column positions as text. */
export type MappingSelection = Record<ImportFieldKey, string>;

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export const emptySelection = (): MappingSelection =>
  Object.fromEntries(
    IMPORT_FIELDS.map((field) => [field.key, ""]),
  ) as MappingSelection;

/**
 * Suggests a column for each field using the header names. It is only a
 * starting point: the user can change every selection.
 */
export const guessMapping = (
  headers: { index: number; name: string }[],
): MappingSelection => {
  const selection = emptySelection();
  const used = new Set<number>();

  for (const field of IMPORT_FIELDS) {
    const match = headers.find(
      (header) =>
        !used.has(header.index) &&
        field.keywords.some((keyword) =>
          normalize(header.name).includes(keyword),
        ),
    );

    if (match) {
      selection[field.key] = String(match.index);
      used.add(match.index);
    }
  }

  return selection;
};
