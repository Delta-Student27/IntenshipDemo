import type { Placement } from "../types/college.types";

interface PlacementSectionProps {
  placements: Placement;
}

export default function PlacementSection({
  placements,
}: PlacementSectionProps) {
  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Placements
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-4">
          <h3 className="font-semibold">
            Highest Package
          </h3>

          <p className="mt-2 text-xl font-bold text-green-600">
            ₹
            {placements.highestPackage.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="font-semibold">
            Average Package
          </h3>

          <p className="mt-2 text-xl font-bold text-blue-600">
            ₹
            {placements.averagePackage.toLocaleString()}
          </p>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="font-semibold">
            Placement Rate
          </h3>

          <p className="mt-2 text-xl font-bold text-purple-600">
            {placements.placementPercentage}%
          </p>
        </div>
      </div>
    </section>
  );
}