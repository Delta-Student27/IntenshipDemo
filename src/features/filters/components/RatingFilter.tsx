interface RatingFilterProps {
  value: number;
  onChange: (value: number) => void;
}

export default function RatingFilter({
  value,
  onChange,
}: RatingFilterProps) {
  return (
    <div>
      <label className="mb-2 block font-medium">
        Minimum Rating
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
        className="w-full rounded-lg border p-2"
      >
        <option value={0}>
          All Ratings
        </option>

        <option value={1}>
          1+
        </option>

        <option value={2}>
          2+
        </option>

        <option value={3}>
          3+
        </option>

        <option value={4}>
          4+
        </option>

        <option value={5}>
          5
        </option>
      </select>
    </div>
  );
}