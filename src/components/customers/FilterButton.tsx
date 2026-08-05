"use client";

import { Filter } from "lucide-react";

interface FilterButtonProps {
  activeFilterCount: number;
  onClick: () => void;
  size?: "sm" | "md";
}

export function FilterButton({ activeFilterCount, onClick, size = "md" }: FilterButtonProps) {
  const isSm = size === "sm";

  return (
    <button
      onClick={onClick}
      className={`relative flex items-center justify-center rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer flex-shrink-0 ${
        isSm ? "h-9 w-9" : "h-10 w-10"
      }`}
      title="All Advanced Filters"
    >
      <Filter className={isSm ? "w-3.5 h-3.5" : "w-4 h-4"} />
      {activeFilterCount > 0 && (
        <span
          className={`absolute rounded-full bg-[#F89B2D] text-white font-bold flex items-center justify-center shadow-sm ${
            isSm ? "-top-1 -right-1 w-4.5 h-4.5 text-[9px]" : "-top-1.5 -right-1.5 w-5 h-5 text-[10px]"
          }`}
        >
          {activeFilterCount}
        </span>
      )}
    </button>
  );
}
