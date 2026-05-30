import type { Review } from "../types/college.types";

interface ReviewSectionProps {
  reviews: Review[];
}

export default function ReviewSection({
  reviews,
}: ReviewSectionProps) {
  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Student Reviews
      </h2>

      <div className="space-y-4">
        {reviews.map((review: Review) => (
          <div
            key={review.id}
            className="rounded-lg border p-4"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold">
                {review.user}
              </h3>

              <span className="font-medium text-yellow-600">
                ⭐ {review.rating}
              </span>
            </div>

            <p className="text-gray-700">
              {review.comment}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}