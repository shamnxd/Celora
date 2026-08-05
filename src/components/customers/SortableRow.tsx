"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  UserCheck,
  PhoneCall,
  UserMinus,
} from "lucide-react";
import { Customer } from "../../types/customer";
import { TableCell, TableRow } from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { getStatusBadgeStyles } from "../../lib/badge-styles";

interface SortableRowProps {
  customer: Customer;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export function SortableRow({
  customer,
  isSelected,
  onToggleSelect,
  onViewDetails,
  onEdit,
  onDelete,
}: SortableRowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: customer.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <TableRow
      ref={setNodeRef}
      style={style}
      className={`border-b border-[#EFE7DD] dark:border-[#2A2A2A] hover:bg-[#F8F2E8]/60 dark:hover:bg-neutral-800/60 transition-colors ${
        isSelected ? "bg-[#FFF5EB] dark:bg-neutral-800/90" : ""
      }`}
    >
      <TableCell className="p-3 text-center w-10">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-[#9E9E9E] dark:text-neutral-500 hover:text-[#111111] dark:hover:text-[#F5F5F5] p-1"
        >
          <GripVertical className="w-4 h-4" />
        </button>
      </TableCell>
      <TableCell className="p-3 text-center w-10">
        <Checkbox
          checked={isSelected}
          onCheckedChange={() => onToggleSelect(customer.id)}
        />
      </TableCell>
      <TableCell className="p-3">
        <div className="flex items-center gap-3">
          <img
            src={customer.avatar}
            alt={customer.name}
            className="w-9 h-9 rounded-full object-cover border border-[#EFE7DD] dark:border-[#2A2A2A]"
          />
          <div>
            <p
              className="font-semibold text-sm text-[#111111] dark:text-[#F5F5F5] hover:text-[#F89B2D] cursor-pointer"
              onClick={() => onViewDetails(customer)}
            >
              {customer.name}
            </p>
            <p className="text-xs text-[#7A7A7A] dark:text-neutral-400">{customer.email}</p>
          </div>
        </div>
      </TableCell>
      <TableCell className="p-3 text-sm text-[#111111] dark:text-[#F5F5F5] font-medium">{customer.company}</TableCell>
      <TableCell className="p-3 text-sm text-[#7A7A7A] dark:text-neutral-400">{customer.phone}</TableCell>
      <TableCell className="p-3">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusBadgeStyles(
            customer.status
          )}`}
        >
          {customer.status === "active" && <UserCheck className="w-3 h-3" />}
          {(customer.status === "lead" || customer.status === "prospect") && <PhoneCall className="w-3 h-3" />}
          {customer.status === "inactive" && <UserMinus className="w-3 h-3" />}
          {customer.status}
        </span>
      </TableCell>
      <TableCell className="p-3 text-sm text-[#7A7A7A]">{customer.lastContact}</TableCell>
      <TableCell className="p-3 text-right">
        <DropdownMenu>
          <DropdownMenuTrigger className="p-1.5 rounded-lg text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8] focus:outline-none cursor-pointer">
            <MoreHorizontal className="w-4 h-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36 bg-white border border-[#EFE7DD] rounded-lg shadow-lg p-1">
            <DropdownMenuItem
              onClick={() => onViewDetails(customer)}
              className="px-3 py-2 text-xs text-[#111111] hover:bg-[#F8F2E8] rounded-md cursor-pointer flex items-center gap-2"
            >
              <Eye className="w-3.5 h-3.5 text-[#7A7A7A]" /> View Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onEdit(customer)}
              className="px-3 py-2 text-xs text-[#111111] hover:bg-[#F8F2E8] rounded-md cursor-pointer flex items-center gap-2"
            >
              <Pencil className="w-3.5 h-3.5 text-[#F89B2D]" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => onDelete(customer)}
              className="px-3 py-2 text-xs text-[#EF4444] hover:bg-red-50 rounded-md cursor-pointer flex items-center gap-2"
            >
              <Trash2 className="w-3.5 h-3.5 text-[#EF4444]" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
}
