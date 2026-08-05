"use client";

import { useState, useEffect } from "react";
import { X, Calendar, Search, AtSign, Star, ChevronDown, Check } from "lucide-react";
import { CustomerStatus, FilterCriteria, SavedFilter } from "../../types/customer";

interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  criteria: FilterCriteria;
  onApply: (newCriteria: FilterCriteria) => void;
  availableCompanies: string[];
  savedFilters: SavedFilter[];
  onSaveFilter: (name: string) => void;
  onApplySavedFilter: (saved: SavedFilter) => void;
}

const STATUS_OPTIONS: { id: CustomerStatus; label: string }[] = [
  { id: "active", label: "Active Customer" },
  { id: "prospect", label: "Prospect" },
  { id: "lead", label: "Lead" },
  { id: "inactive", label: "Inactive Customer" },
  { id: "archive", label: "Archive" },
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

  if (!isOpen) return null;

  const toggleStatus = (status: CustomerStatus) => {
    const updated = localCriteria.statuses.includes(status)
      ? localCriteria.statuses.filter((s) => s !== status)
      : [...localCriteria.statuses, status];
    setLocalCriteria({ ...localCriteria, statuses: updated });
  };

  const toggleCompany = (company: string) => {
    const updated = localCriteria.companies.includes(company)
      ? localCriteria.companies.filter((c) => c !== company)
      : [...localCriteria.companies, company];
    setLocalCriteria({ ...localCriteria, companies: updated });
  };

  const clearStatus = () => {
    setLocalCriteria({ ...localCriteria, statuses: [] });
  };

  const handleApply = () => {
    onApply(localCriteria);
    onClose();
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!filterNameInput.trim()) return;
    onSaveFilter(filterNameInput.trim());
    setFilterNameInput("");
    setSaveModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      {/* Sliding Filter Sidebar (Dark Aesthetic matching exact screenshot) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-sm bg-[#12161F] text-white shadow-2xl border-l border-[#1F2937] flex flex-col justify-between p-6 overflow-y-auto">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-white">Filters</h2>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Save Filter Button */}
            <button
              onClick={() => setSaveModalOpen(true)}
              className="w-full py-2.5 rounded-xl border border-gray-700 bg-gray-900/60 hover:bg-gray-800 text-sm font-medium text-gray-200 transition-all"
            >
              Save Filter
            </button>

            {/* Status Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-200">Status</span>
                <button
                  onClick={clearStatus}
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-2.5">
                {STATUS_OPTIONS.map((item) => {
                  const isChecked = localCriteria.statuses.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      className="flex items-center gap-3 text-sm text-gray-300 cursor-pointer select-none hover:text-white"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleStatus(item.id)}
                        className="w-4 h-4 rounded border-gray-700 bg-gray-900 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-900"
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Company Section */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-200 block">Company</label>
              <div className="relative">
                <div
                  onClick={() => setCompanyDropdownOpen(!companyDropdownOpen)}
                  className="min-h-[42px] p-2 bg-gray-900/80 border border-gray-700 rounded-xl flex flex-wrap items-center gap-1.5 cursor-pointer hover:border-gray-600"
                >
                  {localCriteria.companies.map((comp) => (
                    <span
                      key={comp}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-800 text-xs text-gray-200 border border-gray-700"
                    >
                      {comp}
                      <X
                        className="w-3 h-3 text-gray-400 hover:text-white cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompany(comp);
                        }}
                      />
                    </span>
                  ))}
                  <span className="text-xs text-gray-500 ml-1 flex items-center gap-1">
                    Add... <ChevronDown className="w-3 h-3" />
                  </span>
                </div>

                {companyDropdownOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-[#1A202C] border border-gray-700 rounded-xl shadow-xl py-1 z-30 max-h-40 overflow-y-auto">
                    {availableCompanies.map((company) => {
                      const isSelected = localCriteria.companies.includes(company);
                      return (
                        <div
                          key={company}
                          onClick={() => toggleCompany(company)}
                          className="px-3 py-2 text-xs text-gray-200 hover:bg-gray-800 cursor-pointer flex items-center justify-between"
                        >
                          <span>{company}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-blue-400" />}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Date Range (Last Contact) */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-200 block">
                Date Range (Last Contact)
              </label>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-400 mb-1 block">From</span>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={localCriteria.dateFrom}
                      onChange={(e) =>
                        setLocalCriteria({ ...localCriteria, dateFrom: e.target.value })
                      }
                      className="w-full pl-9 pr-2 py-2 bg-gray-900/80 border border-gray-700 rounded-xl text-gray-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-gray-400 mb-1 block">To</span>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={localCriteria.dateTo}
                      onChange={(e) =>
                        setLocalCriteria({ ...localCriteria, dateTo: e.target.value })
                      }
                      className="w-full pl-9 pr-2 py-2 bg-gray-900/80 border border-gray-700 rounded-xl text-gray-200 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-200 block">Phone Number</label>
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="(555) 123-4567"
                  value={localCriteria.phone}
                  onChange={(e) =>
                    setLocalCriteria({ ...localCriteria, phone: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 bg-gray-900/80 border border-gray-700 rounded-xl text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Email Contains */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-gray-200 block">Email Contains</label>
              <div className="relative">
                <AtSign className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g., @gmail.com"
                  value={localCriteria.email}
                  onChange={(e) =>
                    setLocalCriteria({ ...localCriteria, email: e.target.value })
                  }
                  className="w-full pl-9 pr-3 py-2 bg-gray-900/80 border border-gray-700 rounded-xl text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Apply Filters Button */}
            <button
              onClick={handleApply}
              className="w-full py-3 rounded-xl bg-blue-500 hover:bg-blue-600 font-semibold text-sm text-white shadow-lg shadow-blue-500/20 transition-all"
            >
              Apply Filters
            </button>

            {/* Saved Filters Section */}
            <div className="pt-4 border-t border-gray-800 space-y-3">
              <h3 className="text-sm font-bold text-gray-200">Saved Filters</h3>
              <div className="space-y-1.5">
                {savedFilters.length === 0 ? (
                  <p className="text-xs text-gray-500 italic">No saved filters yet.</p>
                ) : (
                  savedFilters.map((sf) => (
                    <button
                      key={sf.id}
                      onClick={() => {
                        onApplySavedFilter(sf);
                        onClose();
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs text-gray-300 hover:bg-gray-800 hover:text-white flex items-center justify-between transition-colors"
                    >
                      <span>{sf.name}</span>
                      <Star className="w-3.5 h-3.5 text-gray-500 hover:text-yellow-400" />
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Preset Modal */}
      {saveModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#1A202C] text-white rounded-2xl p-6 max-w-sm w-full border border-gray-700 shadow-2xl">
            <h3 className="text-base font-bold text-white">Save Filter Preset</h3>
            <p className="text-xs text-gray-400 mt-1">
              Enter a title to save this custom filter layout.
            </p>
            <form onSubmit={handleSaveSubmit} className="mt-4 space-y-4">
              <input
                type="text"
                placeholder="e.g., High-value prospects"
                value={filterNameInput}
                onChange={(e) => setFilterNameInput(e.target.value)}
                autoFocus
                className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-xl text-xs text-white focus:outline-none focus:border-blue-500"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  className="px-3 py-1.5 text-xs text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-500 text-white rounded-xl text-xs font-semibold hover:bg-blue-600"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
