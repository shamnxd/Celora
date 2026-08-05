"use client";

import { Plus, Download } from "lucide-react";
import { useCustomers, useSavedFilters } from "../../../hooks/useCustomers";
import { useCustomerUI } from "../../../hooks/useCustomerUI";
import { useCustomerExport } from "../../../hooks/useCustomerExport";
import { CustomerModal } from "../../../components/customers/CustomerModal";
import { CustomerFormValues } from "../../../types/modal";
import { CustomerViewModal } from "../../../components/customers/CustomerViewModal";
import { DeleteConfirmDialog } from "../../../components/customers/DeleteConfirmDialog";
import { FilterSidebar } from "../../../components/filters/FilterSidebar";
import { CustomerTable } from "../../../components/customers/CustomerTable";
import { BulkActionBar } from "../../../components/customers/BulkActionBar";
import { toast } from "sonner";

export default function CustomersPage() {
  const ui = useCustomerUI();
  const { exportAll } = useCustomerExport();

  const {
    data,
    isLoading,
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
    criteria: ui.queryCriteria,
    page: ui.page,
    pageSize: ui.pageSize,
    sortBy: ui.sortBy,
  });

  const { savedFilters, saveFilter, deleteFilter } = useSavedFilters();

  const customers = data?.customers ?? [];
  const totalCount = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;
  const availableCompanies = data?.availableCompanies ?? [];

  const handleFormModalSubmit = async (values: CustomerFormValues) => {
    try {
      if (ui.activeModal === "edit" && ui.selectedCustomer) {
        await updateCustomer({ id: ui.selectedCustomer.id, payload: values });
      } else if (ui.activeModal === "add") {
        await createCustomer(values);
      }
      ui.closeModal();
    } catch {
      toast.error("Failed to save customer record");
    }
  };

  const handleConfirmSingleDelete = async () => {
    if (!ui.selectedCustomer) return;
    try {
      await deleteCustomer(ui.selectedCustomer.id);
      ui.closeModal();
    } catch {
      toast.error("Failed to delete customer");
    }
  };

  const handleConfirmBulkDelete = async () => {
    try {
      await bulkDeleteCustomers(ui.selectedIds);
      ui.clearSelection();
      ui.closeModal();
    } catch {
      toast.error("Failed to perform bulk delete");
    }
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
          {(ui.activeFilterCount > 0 || ui.search.trim()) && (
            <button
              onClick={() => exportAll(ui.queryCriteria, ui.sortBy)}
              className="flex items-center justify-center gap-1.5 h-9 sm:h-11 px-3 sm:px-4 bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer flex-1 sm:flex-none"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Export Excel
            </button>
          )}
          <button
            onClick={ui.openAddCustomer}
            className="flex md:hidden items-center justify-center gap-1.5 px-3 h-9 bg-[#111111] dark:bg-[#F5F5F5] text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-lg text-xs font-semibold transition-all border-none flex-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Customer
          </button>
        </div>
      </div>

      {/* Filter Sidebar Drawer */}
      <FilterSidebar
        isOpen={ui.filterSidebarOpen}
        onClose={ui.closeFilters}
        criteria={ui.uiCriteria}
        onApply={ui.applyCriteria}
        availableCompanies={availableCompanies}
        savedFilters={savedFilters}
        onSaveFilter={(name) => saveFilter({ name, criteria: ui.uiCriteria })}
        onApplySavedFilter={(sf) => ui.applyCriteria(sf.criteria)}
        onDeleteSavedFilter={deleteFilter}
      />

      {/* Data Table */}
      <CustomerTable
        customers={customers}
        isLoading={isLoading}
        pagination={{
          currentPage: ui.page,
          pageSize: ui.pageSize,
          totalPages,
          totalCount,
          onPageChange: ui.updatePage,
          onPageSizeChange: ui.updatePageSize,
        }}
        filters={{
          search: ui.search,
          onSearchChange: ui.updateSearch,
          activeFilterCount: ui.activeFilterCount,
          onToggleFilters: ui.toggleFilters,
          onResetFilters: ui.resetFilters,
          criteria: ui.uiCriteria,
          onCriteriaChange: ui.applyCriteria,
          availableCompanies,
        }}
        selection={{
          selectedIds: ui.selectedIds,
          onToggleSelectAll: () => ui.handleToggleSelectAll(customers),
          onToggleSelect: ui.handleToggleSelect,
        }}
        actions={{
          onViewDetails: ui.openViewCustomer,
          onEdit: ui.openEditCustomer,
          onDelete: ui.openSingleDelete,
          onReorder: reorderCustomers,
          onAddCustomer: ui.openAddCustomer,
        }}
      />

      {/* Bulk Action Floating Bar */}
      <BulkActionBar
        selectedCount={ui.selectedIds.length}
        onClearSelection={ui.clearSelection}
        onBulkStatusChange={async (status) => {
          try {
            await bulkUpdateStatus({ ids: ui.selectedIds, status });
            ui.clearSelection();
          } catch {
            toast.error("Failed to update status for selected items");
          }
        }}
        onBulkDelete={ui.openBulkDelete}
      />

      {/* Separate View Customer Modal & Forms */}
      {(() => {
        const activeCustomer = customers.find((c) => c.id === ui.selectedCustomer?.id) || ui.selectedCustomer;
        return (
          <>
            <CustomerViewModal
              customer={activeCustomer}
              isOpen={ui.activeModal === "view"}
              onClose={ui.closeModal}
              onEdit={ui.openEditCustomer}
              onAddNote={async (customerId, text) => {
                try {
                  await addNote({ customerId, text });
                } catch {
                  toast.error("Failed to add note");
                }
              }}
            />

            {/* Add / Edit Customer Form Dialog */}
            <CustomerModal
              isOpen={ui.activeModal === "add" || ui.activeModal === "edit"}
              onClose={ui.closeModal}
              onSubmit={handleFormModalSubmit}
              mode={ui.activeModal === "edit" ? "edit" : "add"}
              customer={activeCustomer}
              isSubmitting={isCreating || isUpdating}
            />
          </>
        );
      })()}

      {/* Confirm Single Delete Modal */}
      <DeleteConfirmDialog
        isOpen={ui.activeModal === "delete"}
        onClose={ui.closeModal}
        onConfirm={handleConfirmSingleDelete}
        title="Delete Customer"
        description={`Are you sure you want to delete ${ui.selectedCustomer?.name || "this customer"}? This action cannot be undone.`}
        isDeleting={isDeleting}
      />

      {/* Confirm Bulk Delete Modal */}
      <DeleteConfirmDialog
        isOpen={ui.activeModal === "bulkDelete"}
        onClose={ui.closeModal}
        onConfirm={handleConfirmBulkDelete}
        title="Bulk Delete Customers"
        description={`Are you sure you want to delete ${ui.selectedIds.length} selected customers?`}
        isDeleting={isBulkDeleting}
      />
    </div>
  );
}
