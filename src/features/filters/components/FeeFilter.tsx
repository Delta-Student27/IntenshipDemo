interface FeeFilterProps {
  value: number;
  onChange: (value: number) => void;
}

export default function FeeFilter({
  value,
  onChange,
}: FeeFilterProps) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">
        Max Fees
      </label>

      <input
        type="range"
        min="50000"
        max="1000000"
        step="10000"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 cursor-pointer"
      />

      <p className="mt-1 text-xs text-gray-500">
        ₹ {value.toLocaleString()}
      </p>
    </div>
  );
}