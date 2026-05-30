import React from "react";
import type {
  ErrorInfo,
  ReactNode,
} from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<
  Props,
  State
> {
  constructor(props: Props) {
    super(props);

    this.state = {
      hasError: false,
    };
  }

  static getDerivedStateFromError(): State {
    return {
      hasError: true,
    };
  }

  componentDidCatch(
    error: Error,
    errorInfo: ErrorInfo
  ) {
    console.error(
      "Error Boundary:",
      error
    );

    console.error(
      "Error Info:",
      errorInfo
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center px-4 text-center">
          <h2 className="mb-2 text-2xl font-bold text-red-600">
            Something went wrong
          </h2>

          <p className="mb-4 text-gray-600">
            An unexpected error occurred.
          </p>

          <button
            onClick={() =>
              window.location.reload()
            }
            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;