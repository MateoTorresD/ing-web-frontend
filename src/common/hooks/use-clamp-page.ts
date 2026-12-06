import { useEffect } from "react";

/**
 * If the URL has a page beyond the last one (e.g. ?page=99, or the last
 * item of the last page was removed), moves to the last available page.
 */
export const useClampPage = (
  page: number,
  totalPages: number | undefined,
  setPage: (page: number, options?: { replace?: boolean }) => void,
) => {
  useEffect(() => {
    if (totalPages && totalPages > 0 && page > totalPages) {
      setPage(totalPages, { replace: true });
    }
  }, [page, totalPages, setPage]);
};
