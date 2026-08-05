"use client";

import { ChevronDown, Check } from "lucide-react";
import { FilterCriteria } from "../../types/customer";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

interface StatusQuickFilterProps {
  criteria: FilterCriteria;
  onCriteriaChange: (newCriteria: FilterCriteria) => void;
  size?: "sm" | "md";
}

export function StatusQuickFilter({ criteria, onCriteriaChange, size = "md" }: StatusQuickFilterProps) {
  const isSm = size === "sm";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`flex items-center gap-1.5 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none ${
          isSm ? "px-2.5 h-9 text-[11px]" : "px-3 h-10 text-xs"
        }`}
      >
        <span>
          Status:{" "}
          <span className="text-[#F89B2D] capitalize">
            {criteria.statuses.length === 1
              ? criteria.statuses[0]
              : criteria.statuses.length > 1
              ? `${criteria.statuses.length} selected`
              : "All"}
          </span>
        </span>
        <ChevronDown className={isSm ? "w-3 h-3 text-[#7A7A7A] dark:text-neutral-400" : "w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400"} />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs min-w-44 rounded-xl p-1.5 outline-none z-50"
      >
        <DropdownMenuItem
          onClick={() => onCriteriaChange({ ...criteria, statuses: [] })}
          className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 ${
            criteria.statuses.length === 0
              ? "bg-[#F89B2D]/10 text-[#F89B2D]"
              : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
          }`}
        >
          <span>All Statuses</span>
          {criteria.statuses.length === 0 && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
        </DropdownMenuItem>
        {(["active", "lead", "prospect", "inactive"] as const).map((status) => {
          const isSelected = criteria.statuses.includes(status);
          const colors = {
            active: "text-[#3DBB63] bg-[#EBF7EE] dark:bg-emerald-950/40",
            lead: "text-[#F89B2D] bg-[#FFF5EB] dark:bg-orange-950/40",
            prospect: "text-[#F89B2D] bg-[#FFF5EB] dark:bg-orange-950/40",
            inactive: "text-[#9E9E9E] bg-neutral-100 dark:bg-neutral-800",
          };
          return (
            <DropdownMenuItem
              key={status}
              onClick={() => onCriteriaChange({ ...criteria, statuses: [status] })}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 capitalize ${colors[status]} ${
                isSelected ? "" : "bg-transparent text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
              }`}
            >
              <span>{status}</span>
              {isSelected && <Check className="w-3.5 h-3.5" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
