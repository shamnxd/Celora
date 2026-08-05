import {
  Customer,
  CustomerStatus,
  FilterCriteria,
  SavedFilter,
  SortField,
  SortOrder,
} from "../types/customer";
import { INITIAL_CUSTOMERS, INITIAL_SAVED_FILTERS } from "../data/mockCustomers";

const CUSTOMERS_STORAGE_KEY = "celora_customers_db";
const FILTERS_STORAGE_KEY = "celora_saved_filters_db";

function delay(ms: number = 200) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStoredCustomers(): Customer[] {
  if (typeof window === "undefined") return INITIAL_CUSTOMERS;
  const stored = localStorage.getItem(CUSTOMERS_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(INITIAL_CUSTOMERS));
    return INITIAL_CUSTOMERS;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return INITIAL_CUSTOMERS;
  }
}

function setStoredCustomers(customers: Customer[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(CUSTOMERS_STORAGE_KEY, JSON.stringify(customers));
  }
}

function getStoredFilters(): SavedFilter[] {
  if (typeof window === "undefined") return INITIAL_SAVED_FILTERS;
  const stored = localStorage.getItem(FILTERS_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(INITIAL_SAVED_FILTERS));
    return INITIAL_SAVED_FILTERS;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return INITIAL_SAVED_FILTERS;
  }
}

function setStoredFilters(filters: SavedFilter[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filters));
  }
}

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
    let data = getStoredCustomers();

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

      if (criteria.statuses && criteria.statuses.length > 0) {
        data = data.filter((c) => criteria.statuses?.includes(c.status));
      }

      if (criteria.companies && criteria.companies.length > 0) {
        data = data.filter((c) => criteria.companies?.includes(c.company));
      }

      if (criteria.phone?.trim()) {
        const phoneQuery = criteria.phone.trim();
        data = data.filter((c) => c.phone.includes(phoneQuery));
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

      let valA = a[sortBy] || "";
      let valB = b[sortBy] || "";

      if (sortBy === "name" || sortBy === "email" || sortBy === "company") {
        valA = (valA as string).toLowerCase();
        valB = (valB as string).toLowerCase();
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return a.order - b.order;
    });

    const total = data.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const startIndex = (page - 1) * pageSize;
    const paginatedCustomers = data.slice(startIndex, startIndex + pageSize);

    return {
      customers: paginatedCustomers,
      total,
      totalPages,
      availableCompanies,
    };
  },

  async getCustomerById(id: string): Promise<Customer | null> {
    await delay();
    const data = getStoredCustomers();
    return data.find((c) => c.id === id) || null;
  },

  async createCustomer(payload: Omit<Customer, "id" | "createdAt" | "order" | "notes"> & { notes?: string }): Promise<Customer> {
    await delay();
    const data = getStoredCustomers();
    const newId = `cust-${Date.now()}`;
    const newOrder = data.length > 0 ? Math.max(...data.map((c) => c.order)) + 1 : 1;

    const newCustomer: Customer = {
      id: newId,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      company: payload.company,
      status: payload.status,
      avatar: payload.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(payload.name)}`,
      lastContact: payload.lastContact || new Date().toISOString().split("T")[0],
      notes: payload.notes
        ? [{ id: `note-${Date.now()}`, text: payload.notes, createdAt: new Date().toISOString() }]
        : [],
      createdAt: new Date().toISOString().split("T")[0],
      order: newOrder,
    };

    const updated = [newCustomer, ...data];
    setStoredCustomers(updated);
    return newCustomer;
  },

  async updateCustomer(
    id: string,
    payload: {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      status?: CustomerStatus;
      lastContact?: string;
      avatar?: string;
      notes?: string;
    }
  ): Promise<Customer> {
    await delay();
    const data = getStoredCustomers();
    const index = data.findIndex((c) => c.id === id);
    if (index === -1) throw new Error("Customer not found");

    const current = data[index];
    const newNotes = payload.notes?.trim()
      ? [{ id: `note-${Date.now()}`, text: payload.notes.trim(), createdAt: new Date().toISOString() }, ...current.notes]
      : current.notes;

    const updatedCustomer: Customer = {
      ...current,
      name: payload.name ?? current.name,
      email: payload.email ?? current.email,
      phone: payload.phone ?? current.phone,
      company: payload.company ?? current.company,
      status: payload.status ?? current.status,
      lastContact: payload.lastContact ?? current.lastContact,
      avatar: payload.avatar ?? current.avatar,
      notes: newNotes,
    };

    data[index] = updatedCustomer;
    setStoredCustomers(data);
    return updatedCustomer;
  },

  async addNote(customerId: string, noteText: string): Promise<Customer> {
    await delay();
    const data = getStoredCustomers();
    const customer = data.find((c) => c.id === customerId);
    if (!customer) throw new Error("Customer not found");

    const newNote = {
      id: `note-${Date.now()}`,
      text: noteText,
      createdAt: new Date().toISOString(),
    };

    customer.notes = [newNote, ...customer.notes];
    setStoredCustomers(data);
    return customer;
  },

  async deleteCustomer(id: string): Promise<void> {
    await delay();
    const data = getStoredCustomers();
    const updated = data.filter((c) => c.id !== id);
    setStoredCustomers(updated);
  },

  async bulkDeleteCustomers(ids: string[]): Promise<void> {
    await delay();
    const data = getStoredCustomers();
    const updated = data.filter((c) => !ids.includes(c.id));
    setStoredCustomers(updated);
  },

  async bulkUpdateStatus(ids: string[], status: CustomerStatus): Promise<void> {
    await delay();
    const data = getStoredCustomers();
    const updated = data.map((c) => (ids.includes(c.id) ? { ...c, status } : c));
    setStoredCustomers(updated);
  },

  async reorderCustomers(reorderedIds: string[]): Promise<void> {
    await delay();
    const data = getStoredCustomers();
    const idToOrderMap = new Map(reorderedIds.map((id, index) => [id, index + 1]));

    const updated = data.map((c) => {
      if (idToOrderMap.has(c.id)) {
        return { ...c, order: idToOrderMap.get(c.id)! };
      }
      return c;
    });

    setStoredCustomers(updated);
  },

  async getSavedFilters(): Promise<SavedFilter[]> {
    await delay();
    return getStoredFilters();
  },

  async saveFilter(name: string, criteria: FilterCriteria): Promise<SavedFilter> {
    await delay();
    const filters = getStoredFilters();
    const newFilter: SavedFilter = {
      id: `sf-${Date.now()}`,
      name,
      criteria,
      order: filters.length + 1,
    };
    const updated = [...filters, newFilter];
    setStoredFilters(updated);
    return newFilter;
  },

  async deleteSavedFilter(id: string): Promise<void> {
    await delay();
    const filters = getStoredFilters();
    const updated = filters.filter((f) => f.id !== id);
    setStoredFilters(updated);
  },
};
