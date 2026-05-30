import SavedCollegeCard from "../../features/saved/components/SavedCollegeCard";

import { useSavedStore } from "../../features/saved/store/savedStore";

export default function SavedPage() {
  const {
    savedColleges,
    removeCollege,
  } = useSavedStore();

  return (
    <div className="mx-auto max-w-7xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Saved Colleges
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {savedColleges.map(
          (college) => (
            <SavedCollegeCard
              key={
                college.id
              }
              {...college}
              onRemove={
                removeCollege
              }
            />
          )
        )}
      </div>
    </div>
  );
}