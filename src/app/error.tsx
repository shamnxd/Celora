"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Error Boundary caught an error:", error);
  }, [error]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center min-h-[60vh]">
      <h2 className="text-3xl font-bold text-neutral-900">Something went wrong!</h2>
      <p className="mt-2 text-neutral-600">
        An error occurred while loading this page.
      </p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-amber-500 px-6 py-3 text-sm font-medium text-white hover:bg-amber-600 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
