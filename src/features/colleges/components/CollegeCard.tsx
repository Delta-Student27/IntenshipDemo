import { Link } from "react-router-dom";
import type { College } from "../types/college.types";

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
      
      <img
        src={college.image}
        alt={college.name}
        className="h-48 w-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "https://via.placeholder.com/400x200?text=College+Image";
        }}
      />

      <div className="p-4">
        <h3 className="mb-2 text-lg font-bold">
          {college.name}
        </h3>

        <p className="mb-2 text-sm text-gray-600">
          📍 {college.location}
        </p>

        <div className="mb-2 flex justify-between">
          <span className="font-medium">
            ₹{college.fees.toLocaleString()}
          </span>

          <span className="font-medium text-yellow-600">
            ⭐ {college.rating}
          </span>
        </div>

        <Link
          to={`/colleges/${college.id}`}
          className="mt-3 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}