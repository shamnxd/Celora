"use client";

import { ChevronDown, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { TablePaginationProps } from "../../types/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

export function PaginationFooter({
  currentPage,
  pageSize,
  totalPages,
  totalCount,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) {
  return (
    <div className="p-4 border-t border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7A7A] dark:text-neutral-400 bg-white dark:bg-[#1E1E1E]">
      <div className="flex items-center gap-2">
        <span>Show</span>
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-xs font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none">
            <span>{pageSize}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs min-w-24 rounded-xl p-1.5 outline-none z-50"
          >
            {[10, 25, 50].map((sz) => (
              <DropdownMenuItem
                key={sz}
                onClick={() => onPageSizeChange(sz)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 ${
                  pageSize === sz
                    ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>{sz}</span>
                {pageSize === sz && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <span>per page (Total {totalCount} records)</span>
      </div>

      <div className="flex items-center gap-2">
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex items-center gap-1 ml-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="p-1.5 rounded-lg border border-[#EFE7DD] dark:border-[#2A2A2A] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 disabled:opacity-40 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="p-1.5 rounded-lg border border-[#EFE7DD] dark:border-[#2A2A2A] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 disabled:opacity-40 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
