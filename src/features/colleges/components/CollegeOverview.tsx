interface CollegeOverviewProps {
  overview: string;
}

export default function CollegeOverview({
  overview,
}: CollegeOverviewProps) {
  return (
    <section className="rounded-xl border bg-white p-6">
      <h2 className="mb-4 text-2xl font-bold">
        Overview
      </h2>

      <p className="leading-7 text-gray-700">
        {overview}
      </p>
    </section>
  );
}