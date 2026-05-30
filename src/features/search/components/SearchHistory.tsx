interface SearchHistoryProps {
  history: string[];

  onSelect: (value: string) => void;

  onClear: () => void;
}

export default function SearchHistory({
  history,
  onSelect,
  onClear,
}: SearchHistoryProps) {
  if (!history.length) {
    return null;
  }

  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">
          Recent Searches
        </h3>

        <button
          onClick={onClear}
          className="text-sm text-red-500"
        >
          Clear
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className="rounded-full bg-gray-100 px-3 py-1 text-sm"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}