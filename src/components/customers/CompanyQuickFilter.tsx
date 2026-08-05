"use client";

import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { FilterCriteria } from "../../types/customer";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

interface CompanyQuickFilterProps {
  criteria: FilterCriteria;
  onCriteriaChange: (newCriteria: FilterCriteria) => void;
  availableCompanies: string[];
  size?: "sm" | "md";
}

export function CompanyQuickFilter({
  criteria,
  onCriteriaChange,
  availableCompanies,
  size = "md",
}: CompanyQuickFilterProps) {
  const [companyQuickSearch, setCompanyQuickSearch] = useState("");
  const [companyQuickOpen, setCompanyQuickOpen] = useState(false);
  const isSm = size === "sm";

  const filteredQuickCompanies = availableCompanies.filter((comp) =>
    comp.toLowerCase().includes(companyQuickSearch.toLowerCase())
  );

  return (
    <Popover open={companyQuickOpen} onOpenChange={setCompanyQuickOpen}>
      <PopoverTrigger
        className={`flex items-center gap-1.5 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none ${
          isSm ? "px-2.5 h-9 text-[11px]" : "px-3 h-10 text-xs"
        }`}
      >
        <span>
          Company:{" "}
          <span className="text-[#F89B2D]">
            {criteria.companies.length === 1
              ? criteria.companies[0]
              : criteria.companies.length > 1
              ? `${criteria.companies.length} selected`
              : "All"}
          </span>
        </span>
        <ChevronDown className={isSm ? "w-3 h-3 text-[#7A7A7A] dark:text-neutral-400" : "w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400"} />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-56 p-2 bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs rounded-xl outline-none flex flex-col gap-1.5 z-50"
      >
        <input
          type="text"
          placeholder="Search company..."
          value={companyQuickSearch}
          onChange={(e) => setCompanyQuickSearch(e.target.value)}
          className="w-full px-2.5 py-1.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-md text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-1 focus:ring-[#F89B2D] flex-shrink-0"
        />
        <div className="overflow-y-auto max-h-48 space-y-0.5">
          <div
            onClick={() => {
              onCriteriaChange({ ...criteria, companies: [] });
              setCompanyQuickOpen(false);
            }}
            className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              criteria.companies.length === 0
                ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
            }`}
          >
            <span>All Companies</span>
            {criteria.companies.length === 0 && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
          </div>
          {filteredQuickCompanies.map((comp) => {
            const isSelected = criteria.companies.includes(comp);
            return (
              <div
                key={comp}
                onClick={() => {
                  onCriteriaChange({ ...criteria, companies: [comp] });
                  setCompanyQuickOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-[#F89B2D]/10 text-[#F89B2D] font-bold"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>{comp}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
              </div>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
