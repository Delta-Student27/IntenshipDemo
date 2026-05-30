import { useQuery } from "@tanstack/react-query";

import { collegesApi } from "../api/collegesApi";

export function useColleges(
  page: number,
  search: string
) {
  return useQuery({
    queryKey: ["colleges", page, search],

    queryFn: () =>
      collegesApi.getColleges(
        page,
        search
      ),
  });
}