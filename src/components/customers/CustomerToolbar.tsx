"use client";

import { X, Plus } from "lucide-react";
import { TableFilterProps } from "../../types/table";
import { Button } from "../ui/button";
import { SearchBox } from "./SearchBox";
import { FilterButton } from "./FilterButton";
import { StatusQuickFilter } from "./StatusQuickFilter";
import { CompanyQuickFilter } from "./CompanyQuickFilter";

interface CustomerToolbarProps extends TableFilterProps {
  onAddCustomer: () => void;
}

export function CustomerToolbar({
  search,
  onSearchChange,
  activeFilterCount,
  onToggleFilters,
  onResetFilters,
  criteria,
  onCriteriaChange,
  availableCompanies,
  onAddCustomer,
}: CustomerToolbarProps) {
  return (
    <>
      {/* Mobile-Only Top Search & Filter Bar (< md) */}
      <div className="md:hidden p-4 border-b border-[#EFE7DD] dark:border-[#2A2A2A] space-y-3 bg-white dark:bg-[#1E1E1E]">
        <div className="flex items-center gap-2 w-full">
          <SearchBox value={search} onChange={onSearchChange} size="sm" />
          
          <FilterButton activeFilterCount={activeFilterCount} onClick={onToggleFilters} size="sm" />

          {activeFilterCount > 0 && (
            <button
              onClick={onResetFilters}
              className="flex items-center justify-center h-9 w-9 rounded-lg bg-white dark:bg-[#121212] border border-red-200 text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer flex-shrink-0"
              title="Reset Filters"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <StatusQuickFilter criteria={criteria} onCriteriaChange={onCriteriaChange} size="sm" />
          <CompanyQuickFilter
            criteria={criteria}
            onCriteriaChange={onCriteriaChange}
            availableCompanies={availableCompanies}
            size="sm"
          />
        </div>
      </div>

      {/* Desktop-Only Search & Filter Trigger Bar (>= md) */}
      <div className="hidden md:flex p-4 border-b border-[#EFE7DD] dark:border-[#2A2A2A] items-center justify-between gap-3 bg-white dark:bg-[#1E1E1E]">
        <div className="flex items-center gap-2.5 w-auto">
          <SearchBox value={search} onChange={onSearchChange} size="md" />

          <div className="flex items-center gap-2">
            <StatusQuickFilter criteria={criteria} onCriteriaChange={onCriteriaChange} size="md" />
            <CompanyQuickFilter
              criteria={criteria}
              onCriteriaChange={onCriteriaChange}
              availableCompanies={availableCompanies}
              size="md"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 w-auto justify-end">
          {activeFilterCount > 0 && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 text-xs text-[#EF4444] font-semibold hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}

          <FilterButton activeFilterCount={activeFilterCount} onClick={onToggleFilters} size="md" />

          <Button
            onClick={onAddCustomer}
            className="flex items-center gap-2 px-5 h-10 bg-[#111111] dark:bg-[#F5F5F5] text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-lg text-xs font-semibold transition-all border-none cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Customer
          </Button>
        </div>
      </div>
    </>
  );
}
