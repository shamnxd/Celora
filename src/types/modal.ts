import { Customer, CustomerStatus, FilterCriteria, SavedFilter } from "./customer";

export interface CustomerFormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
  lastContact: string;
  notes?: string;
}

export interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: CustomerFormValues) => Promise<void>;
  customer?: Customer | null;
  mode: "add" | "edit";
  isSubmitting: boolean;
}

export interface CustomerViewModalProps {
  customer: Customer | null;
  isOpen: boolean;
  onClose: () => void;
  onEdit: (customer: Customer) => void;
  onAddNote: (customerId: string, text: string) => Promise<void>;
}

export interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  title?: string;
  description?: string;
  isDeleting: boolean;
}

export interface BulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkStatusChange: (status: CustomerStatus) => Promise<void>;
  onBulkDelete: () => void;
  onExportSelected: () => void;
}

export interface FilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  criteria: FilterCriteria;
  onApply: (newCriteria: FilterCriteria) => void;
  availableCompanies: string[];
  savedFilters: SavedFilter[];
  onSaveFilter?: (name: string, criteria: FilterCriteria) => void;
  onApplySavedFilter: (savedFilter: SavedFilter) => void;
  onDeleteSavedFilter: (savedFilterId: string) => void;
}
