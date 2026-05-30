import { useState } from "react";

import CollegeGrid from "../../features/colleges/components/CollegeGrid";

import { useColleges } from "../../features/colleges/hooks/useColleges";

import SearchInput from "../../features/search/components/SearchInput";

import FilterPanel from "../../features/filters/components/FilterPanel";

import CollegesSkeleton from "./CollegesSkeleton";

export default function CollegesPage() {
  const [search, setSearch] =
    useState("");

  const {
    data,
    isLoading,
    error,
  } = useColleges(
    1,
    search
  );

  if (isLoading) {
    return (
      <CollegesSkeleton />
    );
  }

  if (error) {
    return (
      <div>
        Failed to load colleges
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl p-6">
      <div className="mb-6">
        <SearchInput
          value={search}
          onChange={setSearch}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FilterPanel />

        <CollegeGrid
          colleges={
            data?.data || []
          }
        />
      </div>
    </div>
  );
}