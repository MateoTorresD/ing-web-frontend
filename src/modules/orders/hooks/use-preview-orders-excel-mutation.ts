import { useMutation } from "@tanstack/react-query";
import { previewOrdersExcelAction } from "../actions/preview-orders-excel.action";

export const usePreviewOrdersExcelMutation = () =>
  useMutation({ mutationFn: previewOrdersExcelAction });
