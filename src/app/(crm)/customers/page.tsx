"use client";

import { useState } from "react";
import { Plus, Download } from "lucide-react";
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
import { useDebounce } from "../../../hooks/useDebounce";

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
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortBy, setSortBy] = useState<SortField>("order");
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
    criteria: { ...criteria, search: debouncedSearch },
    page,
    pageSize,
    sortBy,
    sortOrder,
  });

  const { savedFilters, saveFilter, deleteFilter } = useSavedFilters();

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
    exportCustomersToCSV(customers, "celora_customers.xlsx");
  };

  const handleExportSelected = () => {
    const selectedCustomers = customers.filter((c) => selectedIds.includes(c.id));
    exportCustomersToCSV(selectedCustomers, "selected_customers.xlsx");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111111] dark:text-[#F5F5F5]">
            Customer Directory
          </h1>
          <p className="text-xs sm:text-sm text-[#7A7A7A] dark:text-neutral-400 mt-1">
            Manage, filter, and organize your client base. (Use Ctrl+K to filter)
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-start">
          <button
            onClick={handleExportAll}
            className="flex items-center justify-center gap-1.5 h-9 sm:h-11 px-3 sm:px-4 bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer flex-1 sm:flex-none"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Export Excel
          </button>
          <button
            onClick={() => {
              setFormModalMode("add");
              setEditingCustomer(null);
              setFormModalOpen(true);
            }}
            className="flex md:hidden items-center justify-center gap-1.5 px-3 h-9 bg-[#111111] dark:bg-[#F5F5F5] text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-lg text-xs font-semibold transition-all border-none flex-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Customer
          </button>
        </div>
      </div>

      {/* Filter Sidebar Drawer */}
      <FilterSidebar
        isOpen={filterSidebarOpen}
        onClose={() => setFilterSidebarOpen(false)}
        criteria={criteria}
        onApply={(newCriteria) => {
          setCriteria(newCriteria);
          setSearch(newCriteria.search || "");
          setPage(1);
        }}
        availableCompanies={availableCompanies}
        savedFilters={savedFilters}
        onSaveFilter={(name) => saveFilter({ name, criteria: { ...criteria, search } })}
        onApplySavedFilter={(sf) => {
          setCriteria(sf.criteria);
          setSearch(sf.criteria.search || "");
          setPage(1);
        }}
        onDeleteSavedFilter={deleteFilter}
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
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        onToggleFilters={() => setFilterSidebarOpen((prev) => !prev)}
        activeFilterCount={activeFilterCount}
        onResetFilters={() => {
          setCriteria(DEFAULT_CRITERIA);
          setSearch("");
          setPage(1);
        }}
        onAddCustomer={() => {
          setFormModalMode("add");
          setEditingCustomer(null);
          setFormModalOpen(true);
        }}
        criteria={{ ...criteria, search }}
        onCriteriaChange={(newCriteria) => {
          setCriteria(newCriteria);
          setSearch(newCriteria.search || "");
          setPage(1);
        }}
        availableCompanies={availableCompanies}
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
