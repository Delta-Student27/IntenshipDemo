interface SavedCompareCardProps {
  id: string;

  colleges: string[];

  onRemove: (
    id: string
  ) => void;
}

export default function SavedCompareCard({
  id,
  colleges,
  onRemove,
}: SavedCompareCardProps) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold">
          Saved Comparison
        </h3>

        <button
          onClick={() =>
            onRemove(id)
          }
          className="text-red-500"
        >
          ✕
        </button>
      </div>

      <div className="space-y-2">
        {colleges.map(
          (college) => (
            <p
              key={college}
              className="text-sm"
            >
              • {college}
            </p>
          )
        )}
      </div>
    </div>
  );
}