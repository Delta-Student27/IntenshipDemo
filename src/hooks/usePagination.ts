import { useState } from "react";

export default function usePagination(
  initialPage = 1
) {
  const [page, setPage] =
    useState(initialPage);

  const nextPage = () =>
    setPage((prev) => prev + 1);

  const prevPage = () =>
    setPage((prev) =>
      Math.max(prev - 1, 1)
    );

  const goToPage = (
    pageNumber: number
  ) => setPage(pageNumber);

  return {
    page,
    nextPage,
    prevPage,
    goToPage,
  };
}