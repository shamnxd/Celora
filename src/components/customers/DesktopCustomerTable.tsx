"use client";

import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Customer } from "../../types/customer";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Skeleton } from "../ui/skeleton";
import { Checkbox } from "../ui/checkbox";
import { SortableRow } from "./SortableRow";

interface DesktopCustomerTableProps {
  isLoading: boolean;
  customers: Customer[];
  orderedCustomers: Customer[];
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function DesktopCustomerTable({
  isLoading,
  customers,
  orderedCustomers,
  selectedIds,
  onToggleSelectAll,
  onToggleSelect,
  onViewDetails,
  onEdit,
  onDelete,
}: DesktopCustomerTableProps) {
  const isAllSelected = orderedCustomers.length > 0 && selectedIds.length === orderedCustomers.length;

  return (
    <div className="hidden md:block overflow-x-auto">
      <Table className="w-full text-left border-collapse">
        <TableHeader className="bg-[#F8F2E8]/60 dark:bg-neutral-800/60 border-b border-[#EFE7DD] dark:border-[#2A2A2A]">
          <TableRow className="hover:bg-transparent">
            <TableHead className="p-3 w-10 text-center text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Move
            </TableHead>
            <TableHead className="p-3 w-10 text-center">
              <Checkbox checked={isAllSelected} onCheckedChange={onToggleSelectAll} />
            </TableHead>
            <TableHead className="p-3 text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Customer
            </TableHead>
            <TableHead className="p-3 text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Company
            </TableHead>
            <TableHead className="p-3 text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Phone
            </TableHead>
            <TableHead className="p-3 text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Status
            </TableHead>
            <TableHead className="p-3 text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Last Contact
            </TableHead>
            <TableHead className="p-3 text-right text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, idx) => (
              <TableRow key={idx} className="border-b border-[#EFE7DD] dark:border-[#2A2A2A]">
                <TableCell className="p-3 text-center">
                  <Skeleton className="h-4 w-4 mx-auto bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
                <TableCell className="p-3 text-center">
                  <Skeleton className="h-4 w-4 mx-auto bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
                <TableCell className="p-3">
                  <div className="flex items-center gap-3">
                    <Skeleton className="w-9 h-9 rounded-full bg-[#F8F2E8] dark:bg-neutral-800" />
                    <div className="space-y-1">
                      <Skeleton className="h-4 w-28 bg-[#F8F2E8] dark:bg-neutral-800" />
                      <Skeleton className="h-3 w-36 bg-[#F8F2E8] dark:bg-neutral-800" />
                    </div>
                  </div>
                </TableCell>
                <TableCell className="p-3">
                  <Skeleton className="h-4 w-24 bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
                <TableCell className="p-3">
                  <Skeleton className="h-4 w-24 bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
                <TableCell className="p-3">
                  <Skeleton className="h-6 w-20 rounded-full bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
                <TableCell className="p-3">
                  <Skeleton className="h-4 w-20 bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
                <TableCell className="p-3 text-right">
                  <Skeleton className="h-6 w-6 ml-auto rounded-lg bg-[#F8F2E8] dark:bg-neutral-800" />
                </TableCell>
              </TableRow>
            ))
          ) : customers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="p-12 text-center text-sm text-[#7A7A7A] dark:text-neutral-400">
                No customers found matching criteria.
              </TableCell>
            </TableRow>
          ) : (
            <SortableContext items={orderedCustomers.map((c) => c.id)} strategy={verticalListSortingStrategy}>
              {orderedCustomers.map((customer) => (
                <SortableRow
                  key={customer.id}
                  customer={customer}
                  isSelected={selectedIds.includes(customer.id)}
                  onToggleSelect={onToggleSelect}
                  onViewDetails={onViewDetails}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </SortableContext>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
