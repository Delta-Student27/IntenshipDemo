interface CompareCardProps {
  name: string;

  location: string;

  fees: number;

  rating: number;

  onRemove: () => void;
}

export default function CompareCard({
  name,
  location,
  fees,
  rating,
  onRemove,
}: CompareCardProps) {
  return (
    <div className="rounded-xl border bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold">
          {name}
        </h3>

        <button
          onClick={onRemove}
          className="text-red-500"
        >
          ✕
        </button>
      </div>

      <div className="space-y-2 text-sm">
        <p>
          📍 {location}
        </p>

        <p>
          💰 ₹
          {fees.toLocaleString()}
        </p>

        <p>
          ⭐ {rating}
        </p>
      </div>
    </div>
  );
}