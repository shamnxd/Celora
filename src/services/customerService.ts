import {
  Customer,
  CustomerStatus,
  CreateCustomerPayload,
  UpdateCustomerPayload,
  FilterCriteria,
  SavedFilter,
  SortField,
  SortOrder,
} from "../types/customer";
import { INITIAL_CUSTOMERS, INITIAL_SAVED_FILTERS } from "../data/mockCustomers";

const CUSTOMERS_KEY = "celora_customers_db";
const FILTERS_KEY = "celora_saved_filters_db";

function delay(ms: number = 200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStored<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    return JSON.parse(raw) as T[];
  } catch {
    return fallback;
  }
}

function setStored<T>(key: string, value: T[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

const getCustomers = () => getStored<Customer>(CUSTOMERS_KEY, INITIAL_CUSTOMERS);
const setCustomers = (data: Customer[]) => setStored(CUSTOMERS_KEY, data);
const getFilters = () => getStored<SavedFilter>(FILTERS_KEY, INITIAL_SAVED_FILTERS);
const setFilters = (data: SavedFilter[]) => setStored(FILTERS_KEY, data);

export interface GetCustomersParams {
  criteria?: Partial<FilterCriteria>;
  page?: number;
  pageSize?: number;
  sortBy?: SortField;
  sortOrder?: SortOrder;
}

export interface GetCustomersResult {
  customers: Customer[];
  total: number;
  totalPages: number;
  availableCompanies: string[];
}

export const customerService = {
  async getCustomers(params: GetCustomersParams = {}): Promise<GetCustomersResult> {
    await delay();
    let data = getCustomers();

    const availableCompanies = Array.from(new Set(data.map((c) => c.company))).sort();
    const { criteria, page = 1, pageSize = 10, sortBy = "order", sortOrder = "asc" } = params;

    if (criteria) {
      if (criteria.search?.trim()) {
        const query = criteria.search.trim().toLowerCase();
        data = data.filter(
          (c) =>
            c.name.toLowerCase().includes(query) ||
            c.email.toLowerCase().includes(query) ||
            c.company.toLowerCase().includes(query) ||
            c.phone.includes(query)
        );
      }
      if (criteria.statuses?.length) {
        data = data.filter((c) => criteria.statuses!.includes(c.status));
      }
      if (criteria.companies?.length) {
        data = data.filter((c) => criteria.companies!.includes(c.company));
      }
      if (criteria.phone?.trim()) {
        data = data.filter((c) => c.phone.includes(criteria.phone!.trim()));
      }
      if (criteria.email?.trim()) {
        const emailQuery = criteria.email.trim().toLowerCase();
        data = data.filter((c) => c.email.toLowerCase().includes(emailQuery));
      }
      if (criteria.dateFrom) {
        data = data.filter((c) => c.lastContact >= criteria.dateFrom!);
      }
      if (criteria.dateTo) {
        data = data.filter((c) => c.lastContact <= criteria.dateTo!);
      }
    }

    data.sort((a, b) => {
      if (sortBy === "order") {
        return sortOrder === "asc" ? a.order - b.order : b.order - a.order;
      }
      const isText = sortBy === "name" || sortBy === "email" || sortBy === "company";
      const valA = isText ? (a[sortBy] as string).toLowerCase() : ((a[sortBy] ?? "") as string);
      const valB = isText ? (b[sortBy] as string).toLowerCase() : ((b[sortBy] ?? "") as string);
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return a.order - b.order;
    });

    const total = data.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const startIndex = (page - 1) * pageSize;

    return {
      customers: data.slice(startIndex, startIndex + pageSize),
      total,
      totalPages,
      availableCompanies,
    };
  },

  async getCustomerById(id: string): Promise<Customer | null> {
    await delay();
    return getCustomers().find((c) => c.id === id) ?? null;
  },

  async createCustomer(payload: CreateCustomerPayload): Promise<Customer> {
    await delay();
    const data = getCustomers();
    const newOrder = data.length > 0 ? Math.max(...data.map((c) => c.order)) + 1 : 1;

    const { notes, ...rest } = payload;
    const newCustomer: Customer = {
      ...rest,
      id: `cust-${Date.now()}`,
      avatar: rest.avatar ?? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(rest.name)}`,
      lastContact: rest.lastContact ?? new Date().toISOString().split("T")[0],
      notes: notes?.trim()
        ? [{ id: `note-${Date.now()}`, text: notes.trim(), createdAt: new Date().toISOString() }]
        : [],
      createdAt: new Date().toISOString().split("T")[0],
      order: newOrder,
    };

    setCustomers([newCustomer, ...data]);
    return newCustomer;
  },

  async updateCustomer(id: string, payload: UpdateCustomerPayload): Promise<Customer> {
    await delay();
    const data = getCustomers();
    const index = data.findIndex((c) => c.id === id);
    if (index === -1) throw new Error("Customer not found");

    const current = data[index];
    const newNotes = payload.notes?.trim()
      ? [{ id: `note-${Date.now()}`, text: payload.notes.trim(), createdAt: new Date().toISOString() }, ...current.notes]
      : current.notes;

    const { notes: _, ...fields } = payload;
    data[index] = { ...current, ...fields, notes: newNotes };
    setCustomers(data);
    return data[index];
  },

  async addNote(customerId: string, noteText: string): Promise<Customer> {
    await delay();
    const data = getCustomers();
    const customer = data.find((c) => c.id === customerId);
    if (!customer) throw new Error("Customer not found");

    customer.notes = [
      { id: `note-${Date.now()}`, text: noteText, createdAt: new Date().toISOString() },
      ...customer.notes,
    ];
    setCustomers(data);
    return customer;
  },

  async deleteCustomer(id: string): Promise<void> {
    await delay();
    setCustomers(getCustomers().filter((c) => c.id !== id));
  },

  async bulkDeleteCustomers(ids: string[]): Promise<void> {
    await delay();
    setCustomers(getCustomers().filter((c) => !ids.includes(c.id)));
  },

  async bulkUpdateStatus(ids: string[], status: CustomerStatus): Promise<void> {
    await delay();
    setCustomers(getCustomers().map((c) => (ids.includes(c.id) ? { ...c, status } : c)));
  },

  async reorderCustomers(reorderedIds: string[]): Promise<void> {
    await delay();
    const orderMap = new Map(reorderedIds.map((id, i) => [id, i + 1]));
    setCustomers(
      getCustomers().map((c) => (orderMap.has(c.id) ? { ...c, order: orderMap.get(c.id)! } : c))
    );
  },

  async getSavedFilters(): Promise<SavedFilter[]> {
    await delay();
    return getFilters();
  },

  async saveFilter(name: string, criteria: FilterCriteria): Promise<SavedFilter> {
    await delay();
    const filters = getFilters();
    const newFilter: SavedFilter = {
      id: `sf-${Date.now()}`,
      name,
      criteria,
      order: filters.length + 1,
    };
    setFilters([...filters, newFilter]);
    return newFilter;
  },

  async deleteSavedFilter(id: string): Promise<void> {
    await delay();
    setFilters(getFilters().filter((f) => f.id !== id));
  },
};
