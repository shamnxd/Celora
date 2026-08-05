"use client";

import { useState, useEffect } from "react";
import {
  X,
  Calendar as CalendarIcon,
  Check,
  RotateCcw,
  Save,
  Phone,
  Mail,
  Building2,
  Tag,
  SlidersHorizontal,
} from "lucide-react";
import { FilterCriteria, CustomerStatus, SavedFilter } from "../../types/customer";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";
import { Button } from "../ui/button";

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  criteria: FilterCriteria;
  onApply: (criteria: FilterCriteria) => void;
  availableCompanies: string[];
  savedFilters: SavedFilter[];
  onSaveFilter: (name: string) => void;
  onApplySavedFilter: (filter: SavedFilter) => void;
}

const STATUS_OPTIONS: { label: string; value: CustomerStatus }[] = [
  { label: "Active Customer", value: "active" },
  { label: "Prospect", value: "prospect" },
  { label: "Lead", value: "lead" },
  { label: "Inactive Customer", value: "inactive" },
  { label: "Archive", value: "archive" },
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
}: FilterSidebarProps) {
  const [localCriteria, setLocalCriteria] = useState<FilterCriteria>(criteria);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [filterNameInput, setFilterNameInput] = useState("");
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);

  useEffect(() => {
    setLocalCriteria(criteria);
  }, [criteria, isOpen]);

  const toggleStatus = (status: CustomerStatus) => {
    setLocalCriteria((prev) => {
      const exists = prev.statuses.includes(status);
      return {
        ...prev,
        statuses: exists
          ? prev.statuses.filter((s) => s !== status)
          : [...prev.statuses, status],
      };
    });
  };

  const toggleCompany = (company: string) => {
    setLocalCriteria((prev) => {
      const exists = prev.companies.includes(company);
      return {
        ...prev,
        companies: exists
          ? prev.companies.filter((c) => c !== company)
          : [...prev.companies, company],
      };
    });
  };

  const handleApply = () => {
    onApply(localCriteria);
    onClose();
  };

  const handleReset = () => {
    const emptyCriteria: FilterCriteria = {
      search: "",
      statuses: [],
      companies: [],
      dateFrom: "",
      dateTo: "",
      phone: "",
      email: "",
    };
    setLocalCriteria(emptyCriteria);
    onApply(emptyCriteria);
  };

  const handleSaveFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!filterNameInput.trim()) return;
    onSaveFilter(filterNameInput.trim());
    setFilterNameInput("");
    setSaveModalOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full sm:max-w-md bg-[#161B22] text-white border-l border-[#30363D] p-0 flex flex-col h-full shadow-2xl focus:outline-none"
      >
        {/* Header */}
        <SheetHeader className="p-6 border-b border-[#30363D] flex flex-row items-center justify-between space-y-0 flex-shrink-0 bg-[#161B22]">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#F89B2D]" />
            <SheetTitle className="text-xl font-bold text-white tracking-tight">
              Filters
            </SheetTitle>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSaveModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-600 text-xs font-semibold text-neutral-300 hover:text-white hover:border-neutral-400 transition-all"
            >
              <Save className="w-3.5 h-3.5" /> Save Filter
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#21262D] flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </SheetHeader>

        {/* Scrollable Filter Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                Status
              </label>
              {localCriteria.statuses.length > 0 && (
                <button
                  onClick={() => setLocalCriteria({ ...localCriteria, statuses: [] })}
                  className="text-xs text-[#F89B2D] hover:underline font-medium"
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
                    onClick={() => toggleStatus(opt.value)}
                    className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                      isSelected
                        ? "bg-[#21262D] border-[#F89B2D] text-white"
                        : "bg-[#0D1117]/60 border-[#30363D] text-neutral-300 hover:bg-[#21262D]"
                    }`}
                  >
                    <span className="text-sm font-medium">{opt.label}</span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                        isSelected
                          ? "bg-[#F89B2D] border-[#F89B2D] text-white"
                          : "border-neutral-600 bg-transparent"
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Company Filter Section */}
          <div className="space-y-3 pt-4 border-t border-[#30363D]">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
              Company
            </label>

            {localCriteria.companies.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {localCriteria.companies.map((comp) => (
                  <span
                    key={comp}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F89B2D]/20 border border-[#F89B2D]/40 text-[#F89B2D] rounded-full text-xs font-semibold"
                  >
                    <Tag className="w-3 h-3" />
                    {comp}
                    <button
                      onClick={() => toggleCompany(comp)}
                      className="hover:text-white transition-colors ml-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="relative">
              <button
                onClick={() => setCompanyDropdownOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-[#0D1117] border border-[#30363D] rounded-lg text-xs text-neutral-300 hover:border-neutral-500 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-neutral-400" />
                  Select Companies...
                </span>
                <span className="text-[10px] text-neutral-500">▼</span>
              </button>

              {companyDropdownOpen && (
                <div className="absolute z-20 top-full left-0 right-0 mt-2 bg-[#21262D] border border-[#30363D] rounded-lg p-2 shadow-xl max-h-40 overflow-y-auto space-y-1">
                  {availableCompanies.length === 0 ? (
                    <p className="text-xs text-neutral-500 p-2">No companies found.</p>
                  ) : (
                    availableCompanies.map((comp) => {
                      const isSelected = localCriteria.companies.includes(comp);
                      return (
                        <div
                          key={comp}
                          onClick={() => toggleCompany(comp)}
                          className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer ${
                            isSelected
                              ? "bg-[#F89B2D]/20 text-[#F89B2D] font-bold"
                              : "text-neutral-300 hover:bg-[#30363D]"
                          }`}
                        >
                          <span>{comp}</span>
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Date Range Section */}
          <div className="space-y-3 pt-4 border-t border-[#30363D]">
            <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
              Last Contact Date Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] text-neutral-400 block mb-1">From</span>
                <Popover>
                  <PopoverTrigger className="w-full flex items-center justify-between px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-xs text-white focus:outline-none focus:border-[#F89B2D]">
                    <span>{localCriteria.dateFrom || "Select date"}</span>
                    <CalendarIcon className="w-3.5 h-3.5 text-neutral-400" />
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-[#21262D] border-[#30363D] text-white rounded-lg" align="start">
                    <Calendar
                      mode="single"
                      selected={localCriteria.dateFrom ? new Date(localCriteria.dateFrom) : undefined}
                      onSelect={(date) =>
                        setLocalCriteria({
                          ...localCriteria,
                          dateFrom: date ? date.toISOString().split("T")[0] : "",
                        })
                      }
                      className="bg-[#21262D] text-white rounded-lg"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <span className="text-[10px] text-neutral-400 block mb-1">To</span>
                <Popover>
                  <PopoverTrigger className="w-full flex items-center justify-between px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-xs text-white focus:outline-none focus:border-[#F89B2D]">
                    <span>{localCriteria.dateTo || "Select date"}</span>
                    <CalendarIcon className="w-3.5 h-3.5 text-neutral-400" />
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-[#21262D] border-[#30363D] text-white rounded-lg" align="start">
                    <Calendar
                      mode="single"
                      selected={localCriteria.dateTo ? new Date(localCriteria.dateTo) : undefined}
                      onSelect={(date) =>
                        setLocalCriteria({
                          ...localCriteria,
                          dateTo: date ? date.toISOString().split("T")[0] : "",
                        })
                      }
                      className="bg-[#21262D] text-white rounded-lg"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </div>

          {/* Field Specific Filters Section */}
          <div className="space-y-4 pt-4 border-t border-[#30363D]">
            <div>
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Filter by phone..."
                  value={localCriteria.phone}
                  onChange={(e) =>
                    setLocalCriteria({ ...localCriteria, phone: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F89B2D]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-1.5">
                Email Contains
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="text"
                  placeholder="e.g. @techflow.io"
                  value={localCriteria.email}
                  onChange={(e) =>
                    setLocalCriteria({ ...localCriteria, email: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F89B2D]"
                />
              </div>
            </div>
          </div>

          {/* Saved Filter Presets List */}
          {savedFilters.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-[#30363D]">
              <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider block">
                Saved Filters
              </label>
              <div className="space-y-2">
                {savedFilters.map((sf) => (
                  <button
                    key={sf.id}
                    onClick={() => {
                      onApplySavedFilter(sf);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-lg bg-[#0D1117] border border-[#30363D] hover:border-[#F89B2D] text-xs text-neutral-300 transition-all text-left group"
                  >
                    <span className="font-semibold group-hover:text-white">
                      {sf.name}
                    </span>
                    <span className="text-[10px] text-[#F89B2D] underline">Apply</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Save Filter Preset Modal Popup */}
        {saveModalOpen && (
          <div className="p-4 bg-[#21262D] border-t border-[#30363D]">
            <form onSubmit={handleSaveFilterSubmit} className="space-y-3">
              <label className="text-xs font-bold text-white block">
                Filter Name
              </label>
              <input
                type="text"
                placeholder="e.g. Active Enterprise Prospects"
                value={filterNameInput}
                onChange={(e) => setFilterNameInput(e.target.value)}
                autoFocus
                className="w-full px-3 py-2 bg-[#0D1117] border border-[#30363D] rounded-lg text-xs text-white focus:outline-none focus:border-[#F89B2D]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!filterNameInput.trim()}
                  className="px-3.5 py-1.5 bg-[#F89B2D] text-white rounded-lg text-xs font-semibold disabled:opacity-50"
                >
                  Save Preset
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Footer Actions */}
        <div className="p-6 border-t border-[#30363D] bg-[#161B22] flex items-center gap-3 flex-shrink-0">
          <button
            onClick={handleReset}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#21262D] hover:bg-[#30363D] text-neutral-300 font-semibold text-xs transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear Filters
          </button>

          <button
            onClick={handleApply}
            className="flex-1 py-3 px-4 rounded-lg bg-[#F89B2D] hover:bg-[#E88712] text-white font-bold text-xs shadow-md transition-all text-center"
          >
            Apply Filters
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
