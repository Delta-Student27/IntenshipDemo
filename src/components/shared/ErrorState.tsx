interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  title = "Something went wrong",
  description = "Please try again later.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <h2 className="mb-2 text-xl font-semibold text-red-600">
        {title}
      </h2>

      <p className="mb-4 max-w-md text-gray-600">
        {description}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Retry
        </button>
      )}
    </div>
  );
}