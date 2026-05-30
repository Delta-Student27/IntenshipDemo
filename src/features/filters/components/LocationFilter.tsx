interface LocationFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function LocationFilter({
  value,
  onChange,
}: LocationFilterProps) {
  return (
    <div>
      <label className="mb-2 block font-medium">
        Location
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        placeholder="Mumbai"
        className="w-full rounded-lg border p-2"
      />
    </div>
  );
}