export default function CollegesSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map(
        (item) => (
          <div
            key={item}
            className="animate-pulse rounded-xl border p-4"
          >
            <div className="mb-4 h-40 rounded bg-gray-200" />

            <div className="mb-2 h-4 rounded bg-gray-200" />

            <div className="mb-2 h-4 rounded bg-gray-200" />

            <div className="h-4 w-1/2 rounded bg-gray-200" />
          </div>
        )
      )}
    </div>
  );
}