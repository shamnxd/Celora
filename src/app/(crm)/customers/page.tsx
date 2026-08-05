"use client";

import { useState, useRef } from "react";
import { Plus, Download, RefreshCw, Filter, Search, X } from "lucide-react";
import { useCustomers, useSavedFilters } from "../../../hooks/useCustomers";
import { Customer, CustomerStatus, FilterCriteria, SavedFilter, SortField, SortOrder } from "../../../types/customer";
import { FilterSidebar } from "../../../components/filters/FilterSidebar";
import { CustomerTable } from "../../../components/customers/CustomerTable";
import { CustomerModal, CustomerFormValues } from "../../../components/customers/CustomerModal";
import { CustomerViewModal } from "../../../components/customers/CustomerViewModal";
import { DeleteConfirmDialog } from "../../../components/customers/DeleteConfirmDialog";
import { BulkActionBar } from "../../../components/customers/BulkActionBar";
import { exportCustomersToCSV } from "../../../lib/exportCsv";
import { useKeyboardShortcut } from "../../../hooks/useKeyboardShortcut";

const DEFAULT_CRITERIA: FilterCriteria = {
  search: "",
  statuses: [],
  companies: [],
  dateFrom: "",
  dateTo: "",
  phone: "",
  email: "",
};

export default function CustomersPage() {
  const [criteria, setCriteria] = useState<FilterCriteria>(DEFAULT_CRITERIA);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortBy, setSortBy] = useState<SortField>("name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);

  // Separate Add/Edit Modal state & View Modal state
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [formModalMode, setFormModalMode] = useState<"add" | "edit">("add");
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);

  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(null);
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcut("k", () => {
    setFilterSidebarOpen((prev) => !prev);
  });

  const {
    data,
    isLoading,
    refetch,
    createCustomer,
    isCreating,
    updateCustomer,
    isUpdating,
    addNote,
    deleteCustomer,
    isDeleting,
    bulkDeleteCustomers,
    isBulkDeleting,
    bulkUpdateStatus,
    reorderCustomers,
  } = useCustomers({
    criteria,
    page,
    pageSize,
    sortBy,
    sortOrder,
  });

  const { savedFilters, saveFilter } = useSavedFilters();

  const customers = data?.customers || [];
  const totalCount = data?.total || 0;
  const totalPages = data?.totalPages || 1;
  const availableCompanies = data?.availableCompanies || [];

  const activeFilterCount =
    criteria.statuses.length +
    criteria.companies.length +
    (criteria.dateFrom || criteria.dateTo ? 1 : 0) +
    (criteria.phone ? 1 : 0) +
    (criteria.email ? 1 : 0);

  const handleSortChange = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.length === customers.length && customers.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(customers.map((c) => c.id));
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFormModalSubmit = async (values: CustomerFormValues) => {
    if (formModalMode === "edit" && editingCustomer) {
      await updateCustomer({ id: editingCustomer.id, payload: values });
    } else if (formModalMode === "add") {
      await createCustomer(values);
    }
    setEditingCustomer(null);
    setFormModalOpen(false);
  };

  const handleConfirmSingleDelete = async () => {
    if (!deletingCustomer) return;
    await deleteCustomer(deletingCustomer.id);
    setDeletingCustomer(null);
  };

  const handleConfirmBulkDelete = async () => {
    await bulkDeleteCustomers(selectedIds);
    setSelectedIds([]);
    setIsBulkDeleteModalOpen(false);
  };

  const handleBulkStatusChange = async (status: CustomerStatus) => {
    await bulkUpdateStatus({ ids: selectedIds, status });
    setSelectedIds([]);
  };

  const handleExportAll = () => {
    exportCustomersToCSV(customers, "celora_customers.csv");
  };

  const handleExportSelected = () => {
    const selectedCustomers = customers.filter((c) => selectedIds.includes(c.id));
    exportCustomersToCSV(selectedCustomers, "selected_customers.csv");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111111]">
            Customer Directory
          </h1>
          <p className="text-sm text-[#7A7A7A] mt-1">
            Manage, filter, and organize your client base.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="p-2.5 bg-white border border-[#EFE7DD] text-[#7A7A7A] hover:text-[#111111] rounded-[14px] transition-all"
            title="Refresh List"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={handleExportAll}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-[#EFE7DD] text-[#111111] hover:bg-[#F8F2E8] rounded-[14px] text-sm font-semibold transition-all"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
          <button
            onClick={() => {
              setEditingCustomer(null);
              setFormModalMode("add");
              setFormModalOpen(true);
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white hover:bg-neutral-800 rounded-[14px] text-sm font-semibold shadow-md transition-all"
          >
            <Plus className="w-4 h-4" /> Add Customer
          </button>
        </div>
      </div>

      {/* Top Search & Filter Trigger Bar */}
      <div className="bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] p-4 flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7A7A]" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Quick search by name, email, or company..."
            value={criteria.search}
            onChange={(e) => {
              setCriteria({ ...criteria, search: e.target.value });
              setPage(1);
            }}
            className="w-full pl-10 pr-16 py-2.5 bg-white border border-[#EFE7DD] rounded-[14px] text-sm text-[#111111] placeholder-[#9E9E9E] focus:outline-none focus:ring-2 focus:ring-[#F89B2D]"
          />
          <kbd className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold text-[#7A7A7A] bg-[#F8F2E8] border border-[#EFE7DD]">
            ⌘K
          </kbd>
        </div>

        <button
          onClick={() => setFilterSidebarOpen((prev) => !prev)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-[14px] bg-[#111111] text-white font-medium text-sm hover:bg-neutral-800 transition-all shadow-sm"
        >
          <Filter className="w-4 h-4 text-[#F89B2D]" />
          Filters
          <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-semibold text-[#F89B2D] bg-[#222222] border border-neutral-700">
            ⌘K
          </kbd>
          {activeFilterCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#F89B2D] text-white text-[11px] font-bold flex items-center justify-center ml-1">
              {activeFilterCount}
            </span>
          )}
        </button>

        {activeFilterCount > 0 && (
          <button
            onClick={() => {
              setCriteria(DEFAULT_CRITERIA);
              setPage(1);
            }}
            className="flex items-center gap-1 text-xs text-[#EF4444] font-semibold hover:underline"
          >
            <X className="w-3.5 h-3.5" /> Reset Filters
          </button>
        )}
      </div>

      {/* Filter Sidebar Drawer */}
      <FilterSidebar
        isOpen={filterSidebarOpen}
        onClose={() => setFilterSidebarOpen(false)}
        criteria={criteria}
        onApply={(newCriteria) => {
          setCriteria(newCriteria);
          setPage(1);
        }}
        availableCompanies={availableCompanies}
        savedFilters={savedFilters}
        onSaveFilter={(name) => saveFilter({ name, criteria })}
        onApplySavedFilter={(sf) => {
          setCriteria(sf.criteria);
          setPage(1);
        }}
      />

      {/* Data Table */}
      <CustomerTable
        customers={customers}
        totalCount={totalCount}
        currentPage={page}
        pageSize={pageSize}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
        selectedIds={selectedIds}
        onToggleSelectAll={handleToggleSelectAll}
        onToggleSelect={handleToggleSelect}
        onViewDetails={(c) => {
          setViewingCustomer(c);
          setViewModalOpen(true);
        }}
        onEdit={(c) => {
          setEditingCustomer(c);
          setFormModalMode("edit");
          setFormModalOpen(true);
        }}
        onDelete={(c) => setDeletingCustomer(c)}
        onReorder={reorderCustomers}
        isLoading={isLoading}
      />

      {/* Bulk Action Floating Bar */}
      <BulkActionBar
        selectedCount={selectedIds.length}
        onClearSelection={() => setSelectedIds([])}
        onBulkStatusChange={handleBulkStatusChange}
        onBulkDelete={() => setIsBulkDeleteModalOpen(true)}
        onExportSelected={handleExportSelected}
      />

      {/* Separate View Customer Modal */}
      <CustomerViewModal
        customer={viewingCustomer}
        isOpen={viewModalOpen}
        onClose={() => {
          setViewModalOpen(false);
          setViewingCustomer(null);
        }}
        onEdit={(c) => {
          setViewModalOpen(false);
          setViewingCustomer(null);
          setEditingCustomer(c);
          setFormModalMode("edit");
          setFormModalOpen(true);
        }}
        onAddNote={async (id, text) => {
          const updated = await addNote({ customerId: id, text });
          setViewingCustomer(updated);
        }}
      />

      {/* Shared Add & Edit Customer Form Modal */}
      <CustomerModal
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingCustomer(null);
        }}
        onSubmit={handleFormModalSubmit}
        customer={editingCustomer}
        mode={formModalMode}
        isSubmitting={isCreating || isUpdating}
      />

      {/* Delete Dialogs */}
      <DeleteConfirmDialog
        isOpen={!!deletingCustomer}
        onClose={() => setDeletingCustomer(null)}
        onConfirm={handleConfirmSingleDelete}
        title="Delete Customer Record"
        description={`Are you sure you want to remove ${deletingCustomer?.name}? This action cannot be undone.`}
        isDeleting={isDeleting}
      />

      <DeleteConfirmDialog
        isOpen={isBulkDeleteModalOpen}
        onClose={() => setIsBulkDeleteModalOpen(false)}
        onConfirm={handleConfirmBulkDelete}
        title="Bulk Delete Customers"
        description={`Are you sure you want to delete ${selectedIds.length} selected customers?`}
        isDeleting={isBulkDeleting}
      />
    </div>
  );
}
