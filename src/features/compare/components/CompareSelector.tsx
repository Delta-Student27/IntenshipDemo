interface CompareSelectorProps {
  selected: boolean;

  onToggle: () => void;
}

export default function CompareSelector({
  selected,
  onToggle,
}: CompareSelectorProps) {
  return (
    <button
      onClick={onToggle}
      className={`rounded-lg px-4 py-2 text-sm font-medium ${
        selected
          ? "bg-green-600 text-white"
          : "border border-gray-300"
      }`}
    >
      {selected
        ? "Added"
        : "Compare"}
    </button>
  );
}