"use client";

import { MoreHorizontal, Eye, Pencil, Trash2 } from "lucide-react";
import { Customer } from "../../types/customer";
import { Checkbox } from "../ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { getStatusBadgeStyles } from "../../lib/badge-styles";

interface CustomerCardItemProps {
  customer: Customer;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function CustomerCardItem({
  customer,
  isSelected,
  onToggleSelect,
  onViewDetails,
  onEdit,
  onDelete,
}: CustomerCardItemProps) {
  return (
    <div
      className={`p-3.5 rounded-xl border border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#121212] space-y-2.5 transition-all ${
        isSelected ? "bg-[#FFF5EB]/60 dark:bg-neutral-800/90 border-[#F89B2D]" : ""
      }`}
    >
      {/* Top Bar: Checkbox + Name & Company + Actions */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <Checkbox
            checked={isSelected}
            onCheckedChange={() => onToggleSelect(customer.id)}
          />
          <img
            src={customer.avatar}
            alt={customer.name}
            className="w-8 h-8 rounded-full object-cover border border-[#EFE7DD] dark:border-[#2A2A2A] flex-shrink-0"
          />
          <div>
            <h4
              onClick={() => onViewDetails(customer)}
              className="text-xs font-bold text-[#111111] dark:text-[#F5F5F5] hover:text-[#F89B2D] cursor-pointer transition-colors"
            >
              {customer.name}
            </h4>
            <p className="text-[11px] text-[#7A7A7A] dark:text-neutral-400">{customer.company}</p>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger className="p-1 rounded-lg hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 text-[#7A7A7A] dark:text-neutral-400 hover:text-[#111111] dark:hover:text-[#F5F5F5] transition-colors outline-none cursor-pointer">
            <MoreHorizontal className="w-3.5 h-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white dark:bg-[#1E1E1E] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] rounded-xl shadow-xs p-1 min-w-36 z-50">
            <DropdownMenuItem
              onClick={() => onViewDetails(customer)}
              className="text-xs font-medium gap-2 hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" /> View Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onEdit(customer)}
              className="text-xs font-medium gap-2 hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit Record
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(customer)}
              className="text-xs font-medium gap-2 text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-[#EF4444]" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Details Row: Email, Phone, Status, Date */}
      <div className="pt-2 border-t border-[#EFE7DD]/60 dark:border-[#2A2A2A]/60 grid grid-cols-2 gap-2 text-[11px]">
        <div>
          <span className="text-[9px] text-[#7A7A7A] dark:text-neutral-500 uppercase font-bold block">Email</span>
          <span className="text-[#111111] dark:text-[#F5F5F5] truncate block font-medium">{customer.email}</span>
        </div>
        <div>
          <span className="text-[9px] text-[#7A7A7A] dark:text-neutral-500 uppercase font-bold block">Phone</span>
          <span className="text-[#111111] dark:text-[#F5F5F5] truncate block font-medium">{customer.phone}</span>
        </div>
        <div className="mt-0.5">
          <span className="text-[9px] text-[#7A7A7A] dark:text-neutral-500 uppercase font-bold block">Status</span>
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold capitalize mt-0.5 ${getStatusBadgeStyles(
              customer.status
            )}`}
          >
            {customer.status}
          </span>
        </div>
        <div className="mt-0.5">
          <span className="text-[9px] text-[#7A7A7A] dark:text-neutral-500 uppercase font-bold block">Last Contact</span>
          <span className="text-[#7A7A7A] dark:text-neutral-400 font-medium block mt-0.5">{customer.lastContact}</span>
        </div>
      </div>
    </div>
  );
}
