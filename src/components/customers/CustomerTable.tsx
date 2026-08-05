"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  ArrowUpDown,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  UserMinus,
  PhoneCall,
} from "lucide-react";
import { Customer, SortField, SortOrder } from "../../types/customer";

interface CustomerTableProps {
  customers: Customer[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  sortBy: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField) => void;
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
  onReorder: (reorderedIds: string[]) => void;
  isLoading: boolean;
}

interface SortableRowProps {
  customer: Customer;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

function SortableRow({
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

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={`border-b border-[#EFE7DD] hover:bg-[#F8F2E8]/60 transition-colors ${
        isSelected ? "bg-[#FFF5EB]" : ""
      }`}
    >
      <td className="p-3 text-center">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-[#9E9E9E] hover:text-[#111111] p-1"
        >
          <GripVertical className="w-4 h-4" />
        </button>
      </td>
      <td className="p-3 text-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(customer.id)}
          className="w-4 h-4 rounded border-[#EFE7DD] text-[#F89B2D] focus:ring-[#F89B2D]"
        />
      </td>
      <td className="p-3">
        <div className="flex items-center gap-3">
          <img
            src={customer.avatar}
            alt={customer.name}
            className="w-9 h-9 rounded-full object-cover border border-[#EFE7DD]"
          />
          <div>
            <p className="font-semibold text-sm text-[#111111] hover:text-[#F89B2D] cursor-pointer" onClick={() => onViewDetails(customer)}>
              {customer.name}
            </p>
            <p className="text-xs text-[#7A7A7A]">{customer.email}</p>
          </div>
        </div>
      </td>
      <td className="p-3 text-sm text-[#111111] font-medium">{customer.company}</td>
      <td className="p-3 text-sm text-[#7A7A7A]">{customer.phone}</td>
      <td className="p-3">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize ${
            customer.status === "active"
              ? "bg-[#EBF7EE] text-[#3DBB63]"
              : customer.status === "lead"
              ? "bg-[#FFF5EB] text-[#F89B2D]"
              : "bg-neutral-100 text-[#9E9E9E]"
          }`}
        >
          {customer.status === "active" && <UserCheck className="w-3 h-3" />}
          {customer.status === "lead" && <PhoneCall className="w-3 h-3" />}
          {customer.status === "inactive" && <UserMinus className="w-3 h-3" />}
          {customer.status}
        </span>
      </td>
      <td className="p-3 text-sm text-[#7A7A7A]">{customer.lastContact}</td>
      <td className="p-3 text-right relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-1.5 rounded-lg text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8]"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        {menuOpen && (
          <div className="absolute right-3 mt-1 w-36 bg-white border border-[#EFE7DD] rounded-[14px] shadow-lg py-1 z-30">
            <button
              onClick={() => {
                setMenuOpen(false);
                onViewDetails(customer);
              }}
              className="w-full text-left px-3 py-2 text-xs text-[#111111] hover:bg-[#F8F2E8] flex items-center gap-2"
            >
              <Eye className="w-3.5 h-3.5 text-[#7A7A7A]" /> View Details
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                onEdit(customer);
              }}
              className="w-full text-left px-3 py-2 text-xs text-[#111111] hover:bg-[#F8F2E8] flex items-center gap-2"
            >
              <Pencil className="w-3.5 h-3.5 text-[#7A7A7A]" /> Edit
            </button>
            <button
              onClick={() => {
                setMenuOpen(false);
                onDelete(customer);
              }}
              className="w-full text-left px-3 py-2 text-xs text-[#EF4444] hover:bg-red-50 flex items-center gap-2"
            >
              <Trash2 className="w-3.5 h-3.5 text-[#EF4444]" /> Delete
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}

export function CustomerTable({
  customers,
  totalCount,
  currentPage,
  pageSize,
  totalPages,
  onPageChange,
  onPageSizeChange,
  sortBy,
  sortOrder,
  onSortChange,
  selectedIds,
  onToggleSelectAll,
  onToggleSelect,
  onViewDetails,
  onEdit,
  onDelete,
  onReorder,
  isLoading,
}: CustomerTableProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = customers.findIndex((c) => c.id === active.id);
      const newIndex = customers.findIndex((c) => c.id === over.id);
      const reordered = arrayMove(customers, oldIndex, newIndex);
      onReorder(reordered.map((c) => c.id));
    }
  };

  const isAllSelected = customers.length > 0 && customers.every((c) => selectedIds.includes(c.id));

  return (
    <div className="bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8F2E8]/70 border-b border-[#EFE7DD] text-xs font-bold text-[#7A7A7A] uppercase tracking-wider">
              <th className="p-3 w-10 text-center"></th>
              <th className="p-3 w-10 text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={onToggleSelectAll}
                  className="w-4 h-4 rounded border-[#EFE7DD] text-[#F89B2D] focus:ring-[#F89B2D]"
                />
              </th>
              <th className="p-3 cursor-pointer" onClick={() => onSortChange("name")}>
                <div className="flex items-center gap-1.5">
                  Customer
                  <ArrowUpDown className="w-3 h-3 text-[#7A7A7A]" />
                </div>
              </th>
              <th className="p-3 cursor-pointer" onClick={() => onSortChange("company")}>
                <div className="flex items-center gap-1.5">
                  Company
                  <ArrowUpDown className="w-3 h-3 text-[#7A7A7A]" />
                </div>
              </th>
              <th className="p-3">Phone</th>
              <th className="p-3">Status</th>
              <th className="p-3 cursor-pointer" onClick={() => onSortChange("lastContact")}>
                <div className="flex items-center gap-1.5">
                  Last Contact
                  <ArrowUpDown className="w-3 h-3 text-[#7A7A7A]" />
                </div>
              </th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-[#EFE7DD] animate-pulse">
                  <td colSpan={8} className="p-4">
                    <div className="h-6 bg-neutral-100 rounded-lg w-full" />
                  </td>
                </tr>
              ))
            ) : customers.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-12 text-center text-[#7A7A7A]">
                  <p className="text-base font-semibold text-[#111111]">No customers found</p>
                  <p className="text-xs mt-1">Try tweaking your search or filter parameters.</p>
                </td>
              </tr>
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={customers.map((c) => c.id)} strategy={verticalListSortingStrategy}>
                  {customers.map((customer) => (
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
              </DndContext>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="p-4 border-t border-[#EFE7DD] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7A7A]">
        <div className="flex items-center gap-3">
          <span>
            Showing <strong className="text-[#111111]">{customers.length}</strong> of{" "}
            <strong className="text-[#111111]">{totalCount}</strong> entries
          </span>
          <div className="flex items-center gap-1.5 ml-2">
            <span>Per page:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="bg-white border border-[#EFE7DD] rounded-lg px-2 py-1 text-xs text-[#111111]"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#EFE7DD] hover:bg-[#F8F2E8] disabled:opacity-40 transition-all font-medium text-[#111111]"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Previous
          </button>
          <span className="font-semibold text-[#111111] px-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#EFE7DD] hover:bg-[#F8F2E8] disabled:opacity-40 transition-all font-medium text-[#111111]"
          >
            Next <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
