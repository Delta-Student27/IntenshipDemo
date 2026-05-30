import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center">
        <h1 className="mb-6 text-5xl font-bold">
          Find Your Dream College
        </h1>

        <p className="mb-8 text-lg text-gray-600">
          Search, Compare and Discover
          the best colleges for your future.
        </p>

        <Link
          to="/colleges"
          className="rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Explore Colleges
        </Link>
      </div>
    </div>
  );
}