import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-4 text-7xl font-bold">
        404
      </h1>

      <p className="mb-6 text-gray-600">
        Page not found
      </p>

      <Link
        to="/"
        className="rounded-lg bg-blue-600 px-5 py-3 text-white"
      >
        Go Home
      </Link>
    </div>
  );
}