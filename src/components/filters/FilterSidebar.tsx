"use client";

import { useState } from "react";
import {
  X,
  RotateCcw,
  SlidersHorizontal,
  Save,
  Tag,
  Phone,
  Mail,
  Calendar as CalendarIcon,
  Check,
  Trash2,
} from "lucide-react";
import { FilterCriteria, CustomerStatus, SavedFilter } from "../../types/customer";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  criteria: FilterCriteria;
  onApply: (newCriteria: FilterCriteria) => void;
  availableCompanies: string[];
  savedFilters: SavedFilter[];
  onSaveFilter?: (name: string, criteria: FilterCriteria) => void;
  onApplySavedFilter: (savedFilter: SavedFilter) => void;
  onDeleteSavedFilter: (savedFilterId: string) => void;
}

const STATUS_OPTIONS: { label: string; value: CustomerStatus }[] = [
  { label: "Active Customers", value: "active" },
  { label: "Lead Contacts", value: "lead" },
  { label: "Prospects", value: "prospect" },
  { label: "Inactive Accounts", value: "inactive" },
];

export function FilterSidebar({
  isOpen,
  onClose,
  criteria,
  onApply,
  availableCompanies,
  savedFilters,
  onSaveFilter,
  onApplySavedFilter,
  onDeleteSavedFilter,
}: FilterSidebarProps) {
  const [localCriteria, setLocalCriteria] = useState<FilterCriteria>(criteria);
  const [companySearch, setCompanySearch] = useState("");
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [filterNameInput, setFilterNameInput] = useState("");

  const handleToggleCompanyDropdown = () => {
    setCompanyDropdownOpen(!companyDropdownOpen);
  };

  const toggleStatus = (status: CustomerStatus) => {
    const exists = localCriteria.statuses.includes(status);
    const updated = exists
      ? localCriteria.statuses.filter((s) => s !== status)
      : [...localCriteria.statuses, status];
    setLocalCriteria({ ...localCriteria, statuses: updated });
  };

  const toggleCompany = (company: string) => {
    const exists = localCriteria.companies.includes(company);
    const updated = exists
      ? localCriteria.companies.filter((c) => c !== company)
      : [...localCriteria.companies, company];
    setLocalCriteria({ ...localCriteria, companies: updated });
  };

  const handleReset = () => {
    const resetValues: FilterCriteria = {
      search: "",
      statuses: [],
      companies: [],
      dateFrom: "",
      dateTo: "",
      email: "",
      phone: "",
    };
    setLocalCriteria(resetValues);
    onApply(resetValues);
  };

  const handleApply = () => {
    onApply(localCriteria);
    onClose();
  };

  const handleSaveFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!filterNameInput.trim()) return;
    if (onSaveFilter) {
      onSaveFilter(filterNameInput.trim(), localCriteria);
    }
    setFilterNameInput("");
    setSaveModalOpen(false);
  };

  const filteredCompanies = availableCompanies.filter((comp) =>
    comp.toLowerCase().includes(companySearch.toLowerCase())
  );

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full sm:max-w-md bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border-l border-[#EFE7DD] dark:border-[#2A2A2A] p-0 flex flex-col h-full shadow-2xl focus:outline-none"
      >
        {/* Header */}
        <SheetHeader className="p-5 border-b border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-row items-center justify-between space-y-0 flex-shrink-0 bg-white dark:bg-[#1E1E1E]">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#F89B2D]" />
            <SheetTitle className="text-xl font-bold text-[#111111] dark:text-[#F5F5F5] tracking-tight">
              Filters
            </SheetTitle>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSaveModalOpen(!saveModalOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#EFE7DD] dark:border-[#2A2A2A] text-xs font-semibold transition-all cursor-pointer ${
                saveModalOpen
                  ? "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D] border-[#F89B2D]"
                  : "bg-white dark:bg-[#121212] text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] hover:border-[#F89B2D]"
              }`}
            >
              <Save className="w-3.5 h-3.5" /> Save Filter
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white dark:bg-neutral-800 border border-[#EFE7DD] dark:border-[#2A2A2A] flex items-center justify-center text-[#7A7A7A] dark:text-[#F5F5F5] hover:text-[#111111] dark:hover:bg-neutral-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </SheetHeader>

        {/* Save Filter Preset Inline Card (Opens right under Save Filter button) */}
        {saveModalOpen && (
          <div className="px-5 pt-4 pb-2 bg-white dark:bg-[#1E1E1E] animate-in fade-in-50 slide-in-from-top-2 duration-200 flex-shrink-0">
            <form onSubmit={handleSaveFilterSubmit} className="space-y-3">
              <label className="text-[10px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                Filter Preset Name
              </label>
              <input
                type="text"
                placeholder="e.g. Active Enterprise Prospects"
                value={filterNameInput}
                onChange={(e) => setFilterNameInput(e.target.value)}
                autoFocus
                className="w-full px-3.5 py-2.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]/20 focus:border-[#F89B2D] h-10 font-semibold"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  className="px-3.5 h-8 text-xs font-semibold text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!filterNameInput.trim()}
                  className="px-4 h-8 bg-[#111111] dark:bg-[#F5F5F5] text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-lg text-xs font-semibold disabled:opacity-50 disabled:bg-neutral-200 disabled:text-neutral-400 transition-all border-none cursor-pointer"
                >
                  Save Preset
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Scrollable Filter Body */}
        <div className="flex-1 overflow-y-auto px-5 pb-5 pt-3 space-y-5">
          {/* Status Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
                Status
              </label>
              {localCriteria.statuses.length > 0 && (
                <button
                  onClick={() => setLocalCriteria({ ...localCriteria, statuses: [] })}
                  className="text-xs text-[#F89B2D] hover:underline font-semibold cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>
            <div className="space-y-2">
              {STATUS_OPTIONS.map((opt) => {
                const isSelected = localCriteria.statuses.includes(opt.value);
                return (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2.5 text-sm text-[#111111] dark:text-[#F5F5F5] font-semibold cursor-pointer select-none"
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleStatus(opt.value)}
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Company Filter Section */}
          <div className="space-y-2 pt-3.5 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
            <label className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
              Company
            </label>

            {localCriteria.companies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {localCriteria.companies.map((comp) => (
                  <span
                    key={comp}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F8F2E8] dark:bg-neutral-800 border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] rounded-full text-xs font-semibold"
                  >
                    <Tag className="w-3 h-3 text-[#F89B2D]" />
                    {comp}
                    <button
                      onClick={() => toggleCompany(comp)}
                      className="text-[#7A7A7A] dark:text-neutral-400 hover:text-[#EF4444] transition-colors ml-0.5 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="relative">
              <button
                onClick={handleToggleCompanyDropdown}
                className="w-full flex items-center justify-between px-4 py-2 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] hover:border-[#F89B2D] transition-colors h-9 cursor-pointer"
              >
                <span className="font-semibold text-[#7A7A7A] dark:text-neutral-400">
                  Select Companies...
                </span>
                <span className="text-[10px] text-[#7A7A7A] dark:text-neutral-400">▼</span>
              </button>

              {companyDropdownOpen && (
                <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg p-2 shadow-xl max-h-48 overflow-y-auto space-y-1.5 flex flex-col">
                  <input
                    type="text"
                    placeholder="Search companies..."
                    value={companySearch}
                    onChange={(e) => setCompanySearch(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-md text-xs text-[#111111] dark:text-[#F5F5F5] focus:outline-none focus:ring-1 focus:ring-[#F89B2D] flex-shrink-0"
                  />
                  <div className="overflow-y-auto max-h-36 space-y-0.5">
                    {filteredCompanies.length === 0 ? (
                      <p className="text-xs text-[#7A7A7A] dark:text-neutral-400 p-2">No companies found.</p>
                    ) : (
                      filteredCompanies.map((comp) => {
                        const isSelected = localCriteria.companies.includes(comp);
                        return (
                          <div
                            key={comp}
                            onClick={() => toggleCompany(comp)}
                            className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer ${
                              isSelected
                                ? "bg-[#F89B2D]/10 text-[#F89B2D] font-bold"
                                : "text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                            }`}
                          >
                            <span>{comp}</span>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Date Range Section */}
          <div className="space-y-2 pt-3.5 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
            <label className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
              Last Contact Date Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 font-bold block mb-1">From</span>
                <Popover>
                  <PopoverTrigger className="w-full flex items-center justify-between px-3 py-1.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] focus:outline-none focus:border-[#F89B2D] h-9 font-semibold cursor-pointer">
                    <span>{localCriteria.dateFrom || "Select date"}</span>
                    <CalendarIcon className="w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400" />
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] rounded-lg shadow-xl" align="start">
                    <Calendar
                      mode="single"
                      selected={localCriteria.dateFrom ? new Date(localCriteria.dateFrom) : undefined}
                      onSelect={(date) =>
                        setLocalCriteria({
                          ...localCriteria,
                          dateFrom: date ? date.toISOString().split("T")[0] : "",
                        })
                      }
                      className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] rounded-lg"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <span className="text-[10px] text-[#7A7A7A] dark:text-neutral-400 font-bold block mb-1">To</span>
                <Popover>
                  <PopoverTrigger className="w-full flex items-center justify-between px-3 py-1.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] focus:outline-none focus:border-[#F89B2D] h-9 font-semibold cursor-pointer">
                    <span>{localCriteria.dateTo || "Select date"}</span>
                    <CalendarIcon className="w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400" />
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] rounded-lg shadow-xl" align="start">
                    <Calendar
                      mode="single"
                      selected={localCriteria.dateTo ? new Date(localCriteria.dateTo) : undefined}
                      onSelect={(date) =>
                        setLocalCriteria({
                          ...localCriteria,
                          dateTo: date ? date.toISOString().split("T")[0] : "",
                        })
                      }
                      className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] rounded-lg"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>

          {/* Field Specific Filters Section */}
          <div className="space-y-3 pt-3.5 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
            <div>
              <label className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block mb-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7A7A] dark:text-neutral-400" />
                <Input
                  type="text"
                  placeholder="Filter by phone..."
                  value={localCriteria.phone}
                  onChange={(e) =>
                    setLocalCriteria({ ...localCriteria, phone: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D] h-9"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block mb-1">
                Email Contains
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7A7A] dark:text-neutral-400" />
                <Input
                  type="text"
                  placeholder="e.g. @techflow.io"
                  value={localCriteria.email}
                  onChange={(e) =>
                    setLocalCriteria({ ...localCriteria, email: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D] h-9"
                />
              </div>
            </div>
          </div>

          {/* Saved Filter Presets List */}
          {savedFilters.length > 0 && (
            <div className="space-y-2 pt-3.5 border-t border-[#EFE7DD] dark:border-[#2A2A2A]">
              <label className="text-[11px] font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider block">
                Saved Filters
              </label>
              <div className="space-y-1.5">
                {savedFilters.map((sf) => (
                  <div
                    key={sf.id}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8F2E8]/40 dark:bg-neutral-800/40 border border-[#EFE7DD] dark:border-[#2A2A2A] hover:border-[#F89B2D] text-xs text-[#111111] dark:text-[#F5F5F5] font-semibold transition-all group"
                  >
                    <span className="truncate mr-4 flex-1">
                      {sf.name}
                    </span>
                    <div className="flex items-center gap-3.5 flex-shrink-0">
                      <button
                        onClick={() => {
                          onApplySavedFilter(sf);
                          onClose();
                        }}
                        className="text-[10px] text-[#F89B2D] hover:underline font-bold cursor-pointer"
                      >
                        Apply
                      </button>
                      <button
                        onClick={() => onDeleteSavedFilter(sf.id)}
                        className="text-[#7A7A7A] dark:text-neutral-400 hover:text-[#EF4444] transition-colors p-0.5 cursor-pointer"
                        title="Delete Saved Filter"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#1E1E1E] flex items-center gap-3 flex-shrink-0">
          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 h-11 rounded-lg border border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#121212] text-[#7A7A7A] dark:text-neutral-400 hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 font-bold text-xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear Filters
          </Button>

          <Button
            onClick={handleApply}
            className="flex-1 h-11 rounded-lg bg-[#111111] dark:bg-[#F5F5F5] hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-[#111111] font-bold text-xs shadow-md transition-all text-center border-none cursor-pointer"
          >
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
