"use client";

import { Download, Trash2, CheckCircle2, UserCheck, UserMinus, PhoneCall } from "lucide-react";
import { CustomerStatus } from "../../types/customer";

interface BulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkStatusChange: (status: CustomerStatus) => void;
  onBulkDelete: () => void;
  onExportSelected: () => void;
}

export function BulkActionBar({
  selectedCount,
  onClearSelection,
  onBulkStatusChange,
  onBulkDelete,
  onExportSelected,
}: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#111111] text-white px-6 py-3 rounded-[999px] shadow-2xl flex items-center gap-6 animate-in slide-in-from-bottom-5 duration-200">
      <div className="flex items-center gap-2 text-xs font-semibold">
        <span className="w-5 h-5 rounded-full bg-[#F89B2D] text-white flex items-center justify-center text-[10px] font-bold">
          {selectedCount}
        </span>
        selected
      </div>

      <div className="h-4 w-[1px] bg-neutral-700" />

      {/* Bulk Status Update Buttons */}
      <div className="flex items-center gap-1.5 text-xs">
        <span className="text-neutral-400 mr-1 text-[11px]">Set status:</span>
        <button
          onClick={() => onBulkStatusChange("active")}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-800 hover:bg-[#3DBB63]/20 hover:text-[#3DBB63] transition-colors"
        >
          <UserCheck className="w-3 h-3 text-[#3DBB63]" />
          Active
        </button>
        <button
          onClick={() => onBulkStatusChange("lead")}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-800 hover:bg-[#F89B2D]/20 hover:text-[#F89B2D] transition-colors"
        >
          <PhoneCall className="w-3 h-3 text-[#F89B2D]" />
          Lead
        </button>
        <button
          onClick={() => onBulkStatusChange("inactive")}
          className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-800 hover:bg-neutral-600 transition-colors"
        >
          <UserMinus className="w-3 h-3 text-neutral-400" />
          Inactive
        </button>
      </div>

      <div className="h-4 w-[1px] bg-neutral-700" />

      {/* Export & Delete Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={onExportSelected}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-xs font-medium transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          Export CSV
        </button>
        <button
          onClick={onBulkDelete}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EF4444]/20 text-[#EF4444] hover:bg-[#EF4444] hover:text-white text-xs font-medium transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>

      <button
        onClick={onClearSelection}
        className="text-xs text-neutral-400 hover:text-white underline ml-2"
      >
        Clear
      </button>
    </div>
  );
}
