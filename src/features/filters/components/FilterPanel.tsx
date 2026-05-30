import FeeFilter from "./FeeFilter";
import RatingFilter from "./RatingFilter";
import LocationFilter from "./LocationFilter";
import CourseFilter from "./CourseFilter";

import { useFilterStore } from "../store/filterStore";

export default function FilterPanel() {
  const {
    maxFees,
    rating,
    location,
    course,

    setMaxFees,
    setRating,
    setLocation,
    setCourse,

    resetFilters,
  } = useFilterStore();

  return (
    <div className="space-y-4 rounded-lg border bg-white p-3 shadow-sm w-64">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">
          Filters
        </h2>

        <button
          onClick={resetFilters}
          className="text-xs text-red-500 hover:underline"
        >
          Reset
        </button>
      </div>

      <FeeFilter value={maxFees} onChange={setMaxFees} />
      <RatingFilter value={rating} onChange={setRating} />
      <LocationFilter value={location} onChange={setLocation} />
      <CourseFilter value={course} onChange={setCourse} />
    </div>
  );
}