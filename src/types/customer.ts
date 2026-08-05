export type CustomerStatus = "active" | "prospect" | "lead" | "inactive" | "archive";

export interface CustomerNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
  avatar?: string;
  lastContact: string;
  notes: CustomerNote[];
  createdAt: string;
  order: number;
}

export interface FilterCriteria {
  search: string;
  statuses: CustomerStatus[];
  companies: string[];
  dateFrom: string;
  dateTo: string;
  phone: string;
  email: string;
}

export interface SavedFilter {
  id: string;
  name: string;
  criteria: FilterCriteria;
  order: number;
}

export type SortField = "name" | "email" | "lastContact" | "company" | "order";
export type SortOrder = "asc" | "desc";

export type CreateCustomerPayload = Omit<Customer, "id" | "createdAt" | "order" | "notes"> & {
  notes?: string;
};

export type UpdateCustomerPayload = Partial<
  Pick<Customer, "name" | "email" | "phone" | "company" | "status" | "lastContact" | "avatar">
> & { notes?: string };
