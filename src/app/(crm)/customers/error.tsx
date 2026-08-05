"use client";

import { useEffect } from "react";

export default function CustomersError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Customers boundary error:", error);
  }, [error]);

  return (
    <div className="p-8 bg-white rounded-[24px] border border-[#EFE7DD] text-center space-y-4">
      <h3 className="text-xl font-bold text-[#111111]">
        Failed to load customers
      </h3>
      <p className="text-sm text-[#7A7A7A]">
        {error.message || "An unexpected error occurred while fetching customer data."}
      </p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-[#F89B2D] text-white rounded-[14px] font-medium text-sm hover:bg-[#E88712] transition-colors"
      >
        Retry
      </button>
    </div>
  );
}
