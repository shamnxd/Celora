"use client";

import { Trash2, UserCheck, UserMinus, PhoneCall, X } from "lucide-react";
import { BulkActionBarProps } from "../../types/modal";

export function BulkActionBar({
  selectedCount,
  onClearSelection,
  onBulkStatusChange,
  onBulkDelete,
}: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-2xl sm:rounded-full shadow-2xl flex items-center justify-between gap-3 sm:gap-4 animate-in slide-in-from-bottom-5 duration-200">
      
      {/* Left side actions (Scrollable on small screens) */}
      <div className="flex items-center gap-2.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-2 text-xs font-bold text-[#111111] dark:text-[#F5F5F5] flex-shrink-0">
          <span className="w-5 h-5 rounded-full bg-[#F89B2D] text-white flex items-center justify-center text-[10px] font-bold">
            {selectedCount}
          </span>
          <span className="hidden min-[400px]:inline">selected</span>
        </div>

        <div className="h-5 w-[1px] bg-[#EFE7DD] dark:bg-[#2A2A2A] flex-shrink-0" />

        {/* Bulk Status Update Buttons */}
        <div className="flex items-center gap-1.5 text-xs flex-shrink-0">
          <span className="text-[#7A7A7A] dark:text-neutral-400 mr-1 text-[11px] font-medium hidden sm:inline">Set status:</span>
          <button
            onClick={() => onBulkStatusChange("active")}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EBF7EE] dark:bg-emerald-950/60 text-[#3DBB63] hover:bg-[#3DBB63] hover:text-white transition-colors text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span className="hidden min-[540px]:inline">Active</span>
          </button>
          <button
            onClick={() => onBulkStatusChange("lead")}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D] hover:bg-[#F89B2D] hover:text-white transition-colors text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span className="hidden min-[540px]:inline">Lead</span>
          </button>
          <button
            onClick={() => onBulkStatusChange("inactive")}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-[#7A7A7A] dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-[#111111] dark:hover:text-[#F5F5F5] transition-colors text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <UserMinus className="w-3.5 h-3.5" />
            <span className="hidden min-[540px]:inline">Inactive</span>
          </button>
        </div>
      </div>

      <div className="h-5 w-[1px] bg-[#EFE7DD] dark:bg-[#2A2A2A] flex-shrink-0" />

      {/* Right side actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Delete Action */}
        <button
          onClick={onBulkDelete}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-50 dark:bg-red-950/40 text-[#EF4444] hover:bg-[#EF4444] hover:text-white text-xs font-semibold transition-colors border border-red-100 dark:border-red-900/50 cursor-pointer whitespace-nowrap"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span className="hidden min-[400px]:inline">Delete</span>
        </button>

        <button
          onClick={onClearSelection}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap"
        >
          <X className="w-3.5 h-3.5" />
          <span className="hidden min-[400px]:inline">Clear</span>
        </button>
      </div>
    </div>
  );
}
