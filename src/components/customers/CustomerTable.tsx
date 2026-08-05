"use client";

import { useState, useEffect } from "react";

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
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  UserCheck,
  UserMinus,
  PhoneCall,
  Search,
  Filter,
  X,
  Plus,
  Check,
} from "lucide-react";
import { Customer, SortField, SortOrder, FilterCriteria } from "../../types/customer";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Skeleton } from "../ui/skeleton";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";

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
  search: string;
  onSearchChange: (value: string) => void;
  onToggleFilters: () => void;
  activeFilterCount: number;
  onResetFilters: () => void;
  onAddCustomer: () => void;
  criteria: FilterCriteria;
  onCriteriaChange: (newCriteria: FilterCriteria) => void;
  availableCompanies: string[];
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
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold capitalize ${
            customer.status === "active"
              ? "bg-[#EBF7EE] dark:bg-emerald-950/60 text-[#3DBB63]"
              : customer.status === "lead" || customer.status === "prospect"
              ? "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D]"
              : "bg-neutral-100 dark:bg-neutral-800 text-[#9E9E9E] dark:text-neutral-400"
          }`}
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
          <DropdownMenuTrigger className="p-1.5 rounded-lg text-[#7A7A7A] hover:text-[#111111] hover:bg-[#F8F2E8] focus:outline-none">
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

function CustomerCardItem({
  customer,
  isSelected,
  onToggleSelect,
  onViewDetails,
  onEdit,
  onDelete,
}: SortableRowProps) {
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
            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold capitalize mt-0.5 ${
              customer.status === "active"
                ? "bg-[#EBF7EE] dark:bg-emerald-950/60 text-[#3DBB63]"
                : customer.status === "lead"
                ? "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D]"
                : customer.status === "prospect"
                ? "bg-[#FFF5EB] dark:bg-orange-950/60 text-[#F89B2D]"
                : "bg-neutral-100 dark:bg-neutral-800 text-[#9E9E9E] dark:text-neutral-400"
            }`}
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
  search,
  onSearchChange,
  onToggleFilters,
  activeFilterCount,
  onResetFilters,
  onAddCustomer,
  criteria,
  onCriteriaChange,
  availableCompanies,
}: CustomerTableProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const [orderedCustomers, setOrderedCustomers] = useState<Customer[]>(customers);

  useEffect(() => {
    setOrderedCustomers(customers);
  }, [customers]);

  const isAllSelected = orderedCustomers.length > 0 && selectedIds.length === orderedCustomers.length;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = orderedCustomers.findIndex((c) => c.id === active.id);
      const newIndex = orderedCustomers.findIndex((c) => c.id === over.id);
      const reordered = arrayMove(orderedCustomers, oldIndex, newIndex);
      setOrderedCustomers(reordered);
      onReorder(reordered.map((c) => c.id));
    }
  };

  const [companyQuickSearch, setCompanyQuickSearch] = useState("");
  const [companyQuickOpen, setCompanyQuickOpen] = useState(false);

  const filteredQuickCompanies = availableCompanies.filter((comp) =>
    comp.toLowerCase().includes(companyQuickSearch.toLowerCase())
  );

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
    <div className="bg-white dark:bg-[#1E1E1E] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-[#EFE7DD] dark:border-[#2A2A2A] overflow-hidden">
      {/* Mobile-Only Top Search & Filter Bar (< md) */}
      <div className="md:hidden p-4 border-b border-[#EFE7DD] dark:border-[#2A2A2A] space-y-3 bg-white dark:bg-[#1E1E1E]">
        {/* Row 1: Search input (Left) + Filter icon button (Right) */}
        <div className="flex items-center gap-2 w-full">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A7A7A] dark:text-neutral-400 z-10" />
            <Input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3.5 h-9 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-[11px] text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E]"
            />
          </div>
          
          <button
            onClick={onToggleFilters}
            className="relative flex items-center justify-center h-9 w-9 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer flex-shrink-0"
            title="All Advanced Filters"
          >
            <Filter className="w-3.5 h-3.5" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#F89B2D] text-white text-[9px] font-bold flex items-center justify-center shadow-sm">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              onClick={onResetFilters}
              className="flex items-center justify-center h-9 w-9 rounded-lg bg-white dark:bg-[#121212] border border-red-200 text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/20 transition-all cursor-pointer flex-shrink-0"
              title="Reset Filters"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Row 2: Status & Company Pills */}
        <div className="flex items-center gap-2">
          {/* Status Quick Filter Pill */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5 px-2.5 h-9 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[11px] font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none">
              <span>
                Status:{" "}
                <span className="text-[#F89B2D] capitalize">
                  {criteria.statuses.length === 1
                    ? criteria.statuses[0]
                    : criteria.statuses.length > 1
                    ? `${criteria.statuses.length} selected`
                    : "All"}
                </span>
              </span>
              <ChevronDown className="w-3 h-3 text-[#7A7A7A] dark:text-neutral-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs min-w-44 rounded-xl p-1.5 outline-none z-50">
              <DropdownMenuItem
                onClick={() => onCriteriaChange({ ...criteria, statuses: [] })}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 ${
                  criteria.statuses.length === 0
                    ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>All Statuses</span>
                {criteria.statuses.length === 0 && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onCriteriaChange({ ...criteria, statuses: ["active"] })}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#3DBB63] ${
                  criteria.statuses.includes("active")
                    ? "bg-[#EBF7EE] dark:bg-emerald-950/40"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>Active</span>
                {criteria.statuses.includes("active") && <Check className="w-3.5 h-3.5 text-[#3DBB63]" />}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onCriteriaChange({ ...criteria, statuses: ["lead"] })}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#F89B2D] ${
                  criteria.statuses.includes("lead")
                    ? "bg-[#FFF5EB] dark:bg-orange-950/40"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>Lead</span>
                {criteria.statuses.includes("lead") && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onCriteriaChange({ ...criteria, statuses: ["prospect"] })}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#F89B2D] ${
                  criteria.statuses.includes("prospect")
                    ? "bg-[#FFF5EB] dark:bg-orange-950/40"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>Prospect</span>
                {criteria.statuses.includes("prospect") && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onCriteriaChange({ ...criteria, statuses: ["inactive"] })}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#9E9E9E] ${
                  criteria.statuses.includes("inactive")
                    ? "bg-neutral-100 dark:bg-neutral-800"
                    : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                }`}
              >
                <span>Inactive</span>
                {criteria.statuses.includes("inactive") && <Check className="w-3.5 h-3.5 text-[#9E9E9E]" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Company Quick Filter Pill with Search */}
          <Popover open={companyQuickOpen} onOpenChange={setCompanyQuickOpen}>
            <PopoverTrigger className="flex items-center gap-1.5 px-2.5 h-9 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[11px] font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none">
              <span>
                Company:{" "}
                <span className="text-[#F89B2D]">
                  {criteria.companies.length === 1
                    ? criteria.companies[0]
                    : criteria.companies.length > 1
                    ? `${criteria.companies.length} selected`
                    : "All"}
                </span>
              </span>
              <ChevronDown className="w-3 h-3 text-[#7A7A7A] dark:text-neutral-400" />
            </PopoverTrigger>
            <PopoverContent align="start" className="w-56 p-2 bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs rounded-xl outline-none flex flex-col gap-1.5 z-50">
              <input
                type="text"
                placeholder="Search company..."
                value={companyQuickSearch}
                onChange={(e) => setCompanyQuickSearch(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-md text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-1 focus:ring-[#F89B2D] flex-shrink-0"
              />
              <div className="overflow-y-auto max-h-48 space-y-0.5">
                <div
                  onClick={() => {
                    onCriteriaChange({ ...criteria, companies: [] });
                    setCompanyQuickOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                    criteria.companies.length === 0
                      ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>All Companies</span>
                  {criteria.companies.length === 0 && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                </div>
                {filteredQuickCompanies.map((comp) => {
                  const isSelected = criteria.companies.includes(comp);
                  return (
                    <div
                      key={comp}
                      onClick={() => {
                        onCriteriaChange({ ...criteria, companies: [comp] });
                        setCompanyQuickOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#F89B2D]/10 text-[#F89B2D] font-bold"
                          : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                      }`}
                    >
                      <span>{comp}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                    </div>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Desktop-Only Search & Filter Trigger Bar (>= md) */}
      <div className="hidden md:flex p-4 border-b border-[#EFE7DD] dark:border-[#2A2A2A] items-center justify-between gap-3 bg-white dark:bg-[#1E1E1E]">
        <div className="flex items-center gap-2.5 w-auto">
          <div className="relative w-64">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7A7A7A] dark:text-neutral-400 z-10" />
            <Input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 h-10 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-lg text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E]"
            />
          </div>

          {/* Quick Dropdown Filters (Status: All, Company: All with search) */}
          <div className="flex items-center gap-2">
            {/* Status Quick Filter Pill */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 px-3 h-10 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-xs font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none">
                <span>
                  Status:{" "}
                  <span className="text-[#F89B2D] capitalize">
                    {criteria.statuses.length === 1
                      ? criteria.statuses[0]
                      : criteria.statuses.length > 1
                      ? `${criteria.statuses.length} selected`
                      : "All"}
                  </span>
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs min-w-44 rounded-xl p-1.5 outline-none z-50">
                <DropdownMenuItem
                  onClick={() => onCriteriaChange({ ...criteria, statuses: [] })}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 ${
                    criteria.statuses.length === 0
                      ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>All Statuses</span>
                  {criteria.statuses.length === 0 && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onCriteriaChange({ ...criteria, statuses: ["active"] })}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#3DBB63] ${
                    criteria.statuses.includes("active")
                      ? "bg-[#EBF7EE] dark:bg-emerald-950/40"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>Active</span>
                  {criteria.statuses.includes("active") && <Check className="w-3.5 h-3.5 text-[#3DBB63]" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onCriteriaChange({ ...criteria, statuses: ["lead"] })}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#F89B2D] ${
                    criteria.statuses.includes("lead")
                      ? "bg-[#FFF5EB] dark:bg-orange-950/40"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>Lead</span>
                  {criteria.statuses.includes("lead") && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onCriteriaChange({ ...criteria, statuses: ["prospect"] })}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#F89B2D] ${
                    criteria.statuses.includes("prospect")
                      ? "bg-[#FFF5EB] dark:bg-orange-950/40"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>Prospect</span>
                  {criteria.statuses.includes("prospect") && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onCriteriaChange({ ...criteria, statuses: ["inactive"] })}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 text-[#9E9E9E] ${
                    criteria.statuses.includes("inactive")
                      ? "bg-neutral-100 dark:bg-neutral-800"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>Inactive</span>
                  {criteria.statuses.includes("inactive") && <Check className="w-3.5 h-3.5 text-[#9E9E9E]" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Company Quick Filter Pill with Search */}
            <Popover open={companyQuickOpen} onOpenChange={setCompanyQuickOpen}>
              <PopoverTrigger className="flex items-center gap-1.5 px-3 h-10 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-xs font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none">
                <span>
                  Company:{" "}
                  <span className="text-[#F89B2D]">
                    {criteria.companies.length === 1
                      ? criteria.companies[0]
                      : criteria.companies.length > 1
                      ? `${criteria.companies.length} selected`
                      : "All"}
                  </span>
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400" />
              </PopoverTrigger>
              <PopoverContent align="start" className="w-56 p-2 bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs rounded-xl outline-none flex flex-col gap-1.5 z-50">
                <input
                  type="text"
                  placeholder="Search company..."
                  value={companyQuickSearch}
                  onChange={(e) => setCompanyQuickSearch(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] rounded-md text-xs text-[#111111] dark:text-[#F5F5F5] placeholder-[#9E9E9E] focus:outline-none focus:ring-1 focus:ring-[#F89B2D] flex-shrink-0"
                />
                <div className="overflow-y-auto max-h-48 space-y-0.5">
                  <div
                    onClick={() => {
                      onCriteriaChange({ ...criteria, companies: [] });
                      setCompanyQuickOpen(false);
                    }}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      criteria.companies.length === 0
                        ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                        : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                    }`}
                  >
                    <span>All Companies</span>
                    {criteria.companies.length === 0 && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                  </div>
                  {filteredQuickCompanies.map((comp) => {
                    const isSelected = criteria.companies.includes(comp);
                    return (
                      <div
                        key={comp}
                        onClick={() => {
                          onCriteriaChange({ ...criteria, companies: [comp] });
                          setCompanyQuickOpen(false);
                        }}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-[#F89B2D]/10 text-[#F89B2D] font-bold"
                            : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                        }`}
                      >
                        <span>{comp}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                      </div>
                    );
                  })}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        <div className="flex items-center gap-3 w-auto justify-end">
          {activeFilterCount > 0 && (
            <button
              onClick={onResetFilters}
              className="flex items-center gap-1 text-xs text-[#EF4444] font-semibold hover:underline"
            >
              <X className="w-3.5 h-3.5" /> Reset Filters
            </button>
          )}

          <button
            onClick={onToggleFilters}
            className="relative flex items-center justify-center h-10 w-10 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer"
            title="All Advanced Filters"
          >
            <Filter className="w-4 h-4" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#F89B2D] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                {activeFilterCount}
              </span>
            )}
          </button>

          <Button
            onClick={onAddCustomer}
            className="flex items-center gap-2 px-5 h-10 bg-[#111111] dark:bg-[#F5F5F5] text-white dark:text-[#111111] hover:bg-neutral-800 dark:hover:bg-neutral-200 rounded-lg text-xs font-semibold transition-all border-none cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Customer
          </Button>
        </div>
      </div>

      {/* Mobile Cards View (< md) */}
      <div className="block md:hidden p-4 space-y-3">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-[#EFE7DD] dark:border-[#2A2A2A] bg-white dark:bg-[#121212] space-y-3">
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

      {/* Desktop Data Table View (>= md) */}
      <div className="hidden md:block overflow-x-auto">
        <Table className="w-full text-left border-collapse">
          <TableHeader className="bg-[#F8F2E8]/60 dark:bg-neutral-800/60 border-b border-[#EFE7DD] dark:border-[#2A2A2A]">
            <TableRow className="hover:bg-transparent">
              <TableHead className="p-3 w-10 text-center text-xs font-bold text-[#7A7A7A] dark:text-neutral-400 uppercase tracking-wider">
                Move
              </TableHead>
              <TableHead className="p-3 w-10 text-center">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={onToggleSelectAll}
                />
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
                  <TableCell className="p-3 text-center"><Skeleton className="h-4 w-4 mx-auto bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
                  <TableCell className="p-3 text-center"><Skeleton className="h-4 w-4 mx-auto bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
                  <TableCell className="p-3">
                    <div className="flex items-center gap-3">
                      <Skeleton className="w-9 h-9 rounded-full bg-[#F8F2E8] dark:bg-neutral-800" />
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-28 bg-[#F8F2E8] dark:bg-neutral-800" />
                        <Skeleton className="h-3 w-36 bg-[#F8F2E8] dark:bg-neutral-800" />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="p-3"><Skeleton className="h-4 w-24 bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
                  <TableCell className="p-3"><Skeleton className="h-4 w-24 bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
                  <TableCell className="p-3"><Skeleton className="h-6 w-20 rounded-full bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
                  <TableCell className="p-3"><Skeleton className="h-4 w-20 bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
                  <TableCell className="p-3 text-right"><Skeleton className="h-6 w-6 ml-auto rounded-lg bg-[#F8F2E8] dark:bg-neutral-800" /></TableCell>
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

      {/* Pagination Footer */}
      <div className="p-4 border-t border-[#EFE7DD] dark:border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7A7A] dark:text-neutral-400">
        <div className="flex items-center gap-2">
          <span>Show</span>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1.5 px-3 h-8 rounded-lg bg-white dark:bg-[#121212] border border-[#EFE7DD] dark:border-[#2A2A2A] text-xs font-semibold text-[#111111] dark:text-[#F5F5F5] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 transition-all cursor-pointer outline-none">
              <span>{pageSize}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#7A7A7A] dark:text-neutral-400" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="bg-white dark:bg-[#1E1E1E] text-[#111111] dark:text-[#F5F5F5] border border-[#EFE7DD] dark:border-[#2A2A2A] shadow-xs min-w-24 rounded-xl p-1.5 outline-none z-50">
              {[10, 25, 50].map((sz) => (
                <DropdownMenuItem
                  key={sz}
                  onClick={() => onPageSizeChange(sz)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors my-0.5 ${
                    pageSize === sz
                      ? "bg-[#F89B2D]/10 text-[#F89B2D]"
                      : "hover:bg-[#F8F2E8] dark:hover:bg-neutral-800"
                  }`}
                >
                  <span>{sz}</span>
                  {pageSize === sz && <Check className="w-3.5 h-3.5 text-[#F89B2D]" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <span>per page (Total {totalCount} records)</span>
        </div>

        <div className="flex items-center gap-2">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              className="p-1.5 rounded-lg border border-[#EFE7DD] dark:border-[#2A2A2A] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 disabled:opacity-40 transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="p-1.5 rounded-lg border border-[#EFE7DD] dark:border-[#2A2A2A] hover:bg-[#F8F2E8] dark:hover:bg-neutral-800 disabled:opacity-40 transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
    </DndContext>
  );
}
