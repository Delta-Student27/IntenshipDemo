interface CourseFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CourseFilter({
  value,
  onChange,
}: CourseFilterProps) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">
        Course
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-gray-300 p-1.5 text-sm focus:border-blue-500 focus:outline-none"
      >
        <option value="">All</option>
        <option value="BTech">BTech</option>
        <option value="MBA">MBA</option>
        <option value="BCA">BCA</option>
        <option value="MCA">MCA</option>
      </select>
    </div>
  );
}