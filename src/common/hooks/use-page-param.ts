import { useSearchParams } from "react-router";

const DEFAULT_PAGE = 1;

export const usePageParam = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const parsed = Number(searchParams.get("page"));
  const page =
    Number.isInteger(parsed) && parsed >= DEFAULT_PAGE ? parsed : DEFAULT_PAGE;

  const setPage = (next: number, options?: { replace?: boolean }) => {
    setSearchParams(
      (prev) => {
        prev.set("page", String(Math.max(DEFAULT_PAGE, next)));
        return prev;
      },
      { replace: options?.replace },
    );
  };

  return { page, setPage };
};
