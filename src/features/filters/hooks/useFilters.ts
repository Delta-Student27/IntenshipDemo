import { useFilterStore } from "../store/filterStore";

export default function useFilters() {
  const filters = useFilterStore();

  return filters;
}