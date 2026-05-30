import CompareTable from "../../features/compare/components/CompareTable";

import CompareEmptyState from "../../features/compare/components/CompareEmptyState";

import { useCompareStore } from "../../features/compare/store/compareStore";

export default function ComparePage() {
  const {
    colleges,
    clearCompare,
  } = useCompareStore();

  if (
    colleges.length === 0
  ) {
    return (
      <div className="mx-auto max-w-7xl p-6">
        <CompareEmptyState />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Compare Colleges
        </h1>

        <button
          onClick={
            clearCompare
          }
          className="rounded-lg bg-red-600 px-4 py-2 text-white"
        >
          Clear
        </button>
      </div>

      <CompareTable />
    </div>
  );
}