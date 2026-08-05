"use client";

import { useCallback } from "react";
import { toast } from "sonner";
import { FilterCriteria, SortField } from "../types/customer";
import { exportCustomersToCSV } from "../lib/exportCsv";
import { customerService } from "../services/customerService";

export function useCustomerExport() {
  const exportAll = useCallback(
    async (criteria: FilterCriteria, sortBy: SortField) => {
      try {
        const result = await customerService.getCustomers({
          criteria,
          page: 1,
          pageSize: Number.MAX_SAFE_INTEGER,
          sortBy,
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

  return { exportAll };
}
