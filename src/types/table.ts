import { Customer, FilterCriteria } from "./customer";

export interface TablePaginationProps {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export interface TableFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  activeFilterCount: number;
  onToggleFilters: () => void;
  onResetFilters: () => void;
  criteria: FilterCriteria;
  onCriteriaChange: (newCriteria: FilterCriteria) => void;
  availableCompanies: string[];
}

export interface TableSelectionProps {
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelect: (id: string) => void;
}

export interface TableActionProps {
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
  onReorder: (reorderedIds: string[]) => void;
  onAddCustomer: () => void;
}

export interface CustomerTableProps {
  customers: Customer[];
  isLoading: boolean;
  pagination: TablePaginationProps;
  filters: TableFilterProps;
  selection: TableSelectionProps;
  actions: TableActionProps;
}

export interface SortableRowProps {
  customer: Customer;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}

export interface CustomerCardItemProps {
  customer: Customer;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onViewDetails: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (customer: Customer) => void;
}
