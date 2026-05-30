interface SavedCollegeCardProps {
  id: number;

  name: string;

  location: string;

  fees: number;

  rating: number;

  image: string;

  onRemove: (
    id: number
  ) => void;
}

export default function SavedCollegeCard({
  id,
  name,
  location,
  fees,
  rating,
  image,
  onRemove,
}: SavedCollegeCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <img
        src={image}
        alt={name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <div className="mb-3 flex items-start justify-between">
          <h3 className="font-bold">
            {name}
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

        <p className="mb-2 text-sm text-gray-600">
          📍 {location}
        </p>

        <p className="mb-2">
          ₹
          {fees.toLocaleString()}
        </p>

        <p>
          ⭐ {rating}
        </p>
      </div>
    </div>
  );
}