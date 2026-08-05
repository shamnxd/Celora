"use client";

import { Customer } from "../../types/customer";
import { Skeleton } from "../ui/skeleton";
import { CustomerCardItem } from "./CustomerCardItem";

interface MobileCustomerListProps {
  isLoading: boolean;
  customers: Customer[];
  orderedCustomers: Customer[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function MobileCustomerList({
  isLoading,
  customers,
  orderedCustomers,
  selectedIds,
  onToggleSelect,
  onViewDetails,
  onEdit,
  onDelete,
}: MobileCustomerListProps) {
  return (
    <div className="block md:hidden p-4 space-y-3">
      {isLoading ? (
        Array.from({ length: 3 }).map((_, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#121212] space-y-3"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-full bg-[#F8F2E8] dark:bg-neutral-800" />
              <div className="space-y-1.5 flex-1">
                <Skeleton className="h-4 w-32 bg-[#F8F2E8] dark:bg-neutral-800" />
                <Skeleton className="h-3 w-24 bg-[#F8F2E8] dark:bg-neutral-800" />
              </div>
            </div>
          </div>
        ))
      ) : customers.length === 0 ? (
        <div className="p-8 text-center text-xs text-[#7A7A7A] dark:text-neutral-400">
          No customers found matching criteria.
        </div>
      ) : (
        orderedCustomers.map((customer) => (
          <CustomerCardItem
            key={customer.id}
            customer={customer}
            isSelected={selectedIds.includes(customer.id)}
            onToggleSelect={onToggleSelect}
            onViewDetails={onViewDetails}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
}
