import { useQuery } from "@tanstack/react-query";

import { savedApi } from "../api/savedApi";

export default function useSaved() {
  const savedCollegesQuery =
    useQuery({
      queryKey: [
        "saved-colleges",
      ],

      queryFn:
        savedApi.getSavedColleges,
    });

  const savedComparisonsQuery =
    useQuery({
      queryKey: [
        "saved-comparisons",
      ],

      queryFn:
        savedApi.getSavedComparisons,
    });

  return {
    savedCollegesQuery,

    savedComparisonsQuery,
  };
}