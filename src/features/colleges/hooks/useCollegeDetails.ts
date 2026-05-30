import { useQuery } from "@tanstack/react-query";

import { collegesApi } from "../api/collegesApi";

export function useCollegeDetails(
  id: string
) {
  return useQuery({
    queryKey: ["college", id],

    queryFn: () =>
      collegesApi.getCollegeById(id),

    enabled: !!id,
  });
}