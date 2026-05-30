interface SearchResultsCountProps {
  count: number;
}

export default function SearchResultsCount({
  count,
}: SearchResultsCountProps) {
  return (
    <p className="text-sm text-gray-600">
      {count} colleges found
    </p>
  );
}