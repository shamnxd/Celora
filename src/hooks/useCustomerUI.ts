"use client";

import { useReducer, useMemo, useCallback } from "react";
import { Customer, FilterCriteria, SortField } from "../types/customer";
import { useKeyboardShortcut } from "./useKeyboardShortcut";
import { useDebounce } from "./useDebounce";

const DEFAULT_CRITERIA: FilterCriteria = {
  search: "",
  statuses: [],
  companies: [],
  dateFrom: "",
  dateTo: "",
  phone: "",
  email: "",
};

export type UIModalMode = "add" | "edit" | "view" | "delete" | "bulkDelete" | null;

export interface CustomerUIState {
  criteria: FilterCriteria;
  search: string;
  page: number;
  pageSize: number;
  sortBy: SortField;
  selectedIds: string[];
  filterSidebarOpen: boolean;
  activeModal: UIModalMode;
  selectedCustomer: Customer | null;
}

type UIAction =
  | { type: "UPDATE"; payload: Partial<CustomerUIState> }
  | { type: "TOGGLE_SELECT"; payload: string }
  | { type: "TOGGLE_SELECT_ALL"; payload: Customer[] }
  | { type: "CLEAR_SELECTION" };

const initialState: CustomerUIState = {
  criteria: DEFAULT_CRITERIA,
  search: "",
  page: 1,
  pageSize: 10,
  sortBy: "order",
  selectedIds: [],
  filterSidebarOpen: false,
  activeModal: null,
  selectedCustomer: null,
};

function customerUIReducer(state: CustomerUIState, action: UIAction): CustomerUIState {
  switch (action.type) {
    case "UPDATE":
      return { ...state, ...action.payload };

    case "TOGGLE_SELECT": {
      const exists = state.selectedIds.includes(action.payload);
      return {
        ...state,
        selectedIds: exists
          ? state.selectedIds.filter((id) => id !== action.payload)
          : [...state.selectedIds, action.payload],
      };
    }

    case "TOGGLE_SELECT_ALL": {
      const allSelected =
        action.payload.length > 0 && action.payload.every((c) => state.selectedIds.includes(c.id));
      return { ...state, selectedIds: allSelected ? [] : action.payload.map((c) => c.id) };
    }

    case "CLEAR_SELECTION":
      return { ...state, selectedIds: [] };

    default:
      return state;
  }
}

export function useCustomerUI() {
  const [state, dispatch] = useReducer(customerUIReducer, initialState);
  const debouncedSearch = useDebounce(state.search, 300);

  const toggleFilters = useCallback(
    () => dispatch({ type: "UPDATE", payload: { filterSidebarOpen: !state.filterSidebarOpen } }),
    [state.filterSidebarOpen]
  );
  useKeyboardShortcut("k", toggleFilters);

  const activeFilterCount = useMemo(
    () =>
      state.criteria.statuses.length +
      state.criteria.companies.length +
      (state.criteria.dateFrom || state.criteria.dateTo ? 1 : 0) +
      (state.criteria.phone ? 1 : 0) +
      (state.criteria.email ? 1 : 0),
    [state.criteria]
  );

  const queryCriteria = useMemo(
    () => ({ ...state.criteria, search: debouncedSearch }),
    [state.criteria, debouncedSearch]
  );

  return {
    queryCriteria,
    uiCriteria: { ...state.criteria, search: state.search },
    search: state.search,
    criteria: state.criteria,
    page: state.page,
    pageSize: state.pageSize,
    sortBy: state.sortBy,
    selectedIds: state.selectedIds,
    filterSidebarOpen: state.filterSidebarOpen,
    activeModal: state.activeModal,
    selectedCustomer: state.selectedCustomer,
    activeFilterCount,

    openAddCustomer: () => dispatch({ type: "UPDATE", payload: { activeModal: "add", selectedCustomer: null } }),
    openEditCustomer: (customer: Customer) => dispatch({ type: "UPDATE", payload: { activeModal: "edit", selectedCustomer: customer } }),
    openViewCustomer: (customer: Customer) => dispatch({ type: "UPDATE", payload: { activeModal: "view", selectedCustomer: customer } }),
    openSingleDelete: (customer: Customer) => dispatch({ type: "UPDATE", payload: { activeModal: "delete", selectedCustomer: customer } }),
    openBulkDelete: () => dispatch({ type: "UPDATE", payload: { activeModal: "bulkDelete", selectedCustomer: null } }),
    closeModal: () => dispatch({ type: "UPDATE", payload: { activeModal: null, selectedCustomer: null } }),
    toggleFilters,
    closeFilters: () => dispatch({ type: "UPDATE", payload: { filterSidebarOpen: false } }),
    resetFilters: () => dispatch({ type: "UPDATE", payload: { criteria: DEFAULT_CRITERIA, search: "", page: 1 } }),
    applyCriteria: (c: FilterCriteria) => dispatch({ type: "UPDATE", payload: { criteria: c, search: c.search || "", page: 1 } }),
    updateSearch: (s: string) => dispatch({ type: "UPDATE", payload: { search: s, page: 1 } }),
    updatePage: (p: number) => dispatch({ type: "UPDATE", payload: { page: p } }),
    updatePageSize: (s: number) => dispatch({ type: "UPDATE", payload: { pageSize: s, page: 1 } }),
    handleSortChange: (f: SortField) => dispatch({ type: "UPDATE", payload: { sortBy: f, page: 1 } }),
    handleToggleSelectAll: (customers: Customer[]) => dispatch({ type: "TOGGLE_SELECT_ALL", payload: customers }),
    handleToggleSelect: (id: string) => dispatch({ type: "TOGGLE_SELECT", payload: id }),
    clearSelection: () => dispatch({ type: "CLEAR_SELECTION" }),
  };
}
