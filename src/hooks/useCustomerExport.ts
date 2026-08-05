"use client";

import { useCallback } from "react";
import { toast } from "sonner";
import { Customer, FilterCriteria, SortField, SortOrder } from "../types/customer";
import { exportCustomersToCSV } from "../lib/exportCsv";
import { customerService } from "../services/customerService";

export function useCustomerExport() {
  const exportAll = useCallback(
    async (criteria: FilterCriteria, sortBy: SortField, sortOrder: SortOrder) => {
      try {
        const result = await customerService.getCustomers({
          criteria,
          page: 1,
          pageSize: Number.MAX_SAFE_INTEGER,
          sortBy,
          sortOrder,
        });
        exportCustomersToCSV(result.customers, "celora_customers.xlsx");
        toast.success("Customers exported successfully");
      } catch (error) {
        console.error("Export failed:", error);
        toast.error("Failed to export customers");
      }
    },
    []
  );

  const exportSelected = useCallback((selectedCustomers: Customer[]) => {
    try {
      if (selectedCustomers.length === 0) {
        toast.error("No customers selected for export");
        return;
      }
      exportCustomersToCSV(selectedCustomers, "selected_customers.xlsx");
      toast.success(`Exported ${selectedCustomers.length} selected customers`);
    } catch (error) {
      console.error("Export selected failed:", error);
      toast.error("Failed to export selected customers");
    }
  }, []);

  return {
    exportAll,
    exportSelected,
  };
}
