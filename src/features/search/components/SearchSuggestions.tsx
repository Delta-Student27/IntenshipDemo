interface SearchSuggestionsProps {
  suggestions: string[];

  onSelect: (value: string) => void;
}

export default function SearchSuggestions({
  suggestions,
  onSelect,
}: SearchSuggestionsProps) {
  if (!suggestions.length) {
    return null;
  }

  return (
    <div className="mt-2 rounded-lg border bg-white shadow-sm">
      {suggestions.map((item) => (
        <button
          key={item}
          onClick={() => onSelect(item)}
          className="block w-full px-4 py-3 text-left hover:bg-gray-100"
        >
          {item}
        </button>
      ))}
    </div>
  );
}