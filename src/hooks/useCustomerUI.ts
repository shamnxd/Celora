"use client";

import { useReducer, useMemo, useCallback } from "react";
import { Customer, FilterCriteria, SortField, SortOrder } from "../types/customer";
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
  sortOrder: SortOrder;
  selectedIds: string[];
  filterSidebarOpen: boolean;
  activeModal: UIModalMode;
  selectedCustomer: Customer | null;
}

type UIAction =
  | { type: "SET_SEARCH"; payload: string }
  | { type: "SET_CRITERIA"; payload: FilterCriteria }
  | { type: "RESET_FILTERS" }
  | { type: "SET_PAGE"; payload: number }
  | { type: "SET_PAGE_SIZE"; payload: number }
  | { type: "SET_SORT"; payload: SortField }
  | { type: "TOGGLE_SELECT"; payload: string }
  | { type: "TOGGLE_SELECT_ALL"; payload: Customer[] }
  | { type: "CLEAR_SELECTION" }
  | { type: "TOGGLE_FILTERS" }
  | { type: "CLOSE_FILTERS" }
  | { type: "OPEN_MODAL"; modal: UIModalMode; customer?: Customer | null }
  | { type: "CLOSE_MODAL" };

const initialState: CustomerUIState = {
  criteria: DEFAULT_CRITERIA,
  search: "",
  page: 1,
  pageSize: 10,
  sortBy: "order",
  sortOrder: "asc",
  selectedIds: [],
  filterSidebarOpen: false,
  activeModal: null,
  selectedCustomer: null,
};

function customerUIReducer(state: CustomerUIState, action: UIAction): CustomerUIState {
  switch (action.type) {
    case "SET_SEARCH":
      return { ...state, search: action.payload, page: 1 };

    case "SET_CRITERIA":
      return {
        ...state,
        criteria: action.payload,
        search: action.payload.search || "",
        page: 1,
      };

    case "RESET_FILTERS":
      return {
        ...state,
        criteria: DEFAULT_CRITERIA,
        search: "",
        page: 1,
      };

    case "SET_PAGE":
      return { ...state, page: action.payload };

    case "SET_PAGE_SIZE":
      return { ...state, pageSize: action.payload, page: 1 };

    case "SET_SORT": {
      const isSameField = state.sortBy === action.payload;
      return {
        ...state,
        sortBy: action.payload,
        sortOrder: isSameField ? (state.sortOrder === "asc" ? "desc" : "asc") : "asc",
      };
    }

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
      const customers = action.payload;
      const allSelected =
        customers.length > 0 && customers.every((c) => state.selectedIds.includes(c.id));
      return {
        ...state,
        selectedIds: allSelected ? [] : customers.map((c) => c.id),
      };
    }

    case "CLEAR_SELECTION":
      return { ...state, selectedIds: [] };

    case "TOGGLE_FILTERS":
      return { ...state, filterSidebarOpen: !state.filterSidebarOpen };

    case "CLOSE_FILTERS":
      return { ...state, filterSidebarOpen: false };

    case "OPEN_MODAL":
      return {
        ...state,
        activeModal: action.modal,
        selectedCustomer: action.customer ?? null,
      };

    case "CLOSE_MODAL":
      return {
        ...state,
        activeModal: null,
        selectedCustomer: null,
      };

    default:
      return state;
  }
}

export function useCustomerUI() {
  const [state, dispatch] = useReducer(customerUIReducer, initialState);
  const debouncedSearch = useDebounce(state.search, 300);

  const toggleFilters = useCallback(() => {
    dispatch({ type: "TOGGLE_FILTERS" });
  }, []);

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

  const uiCriteria = useMemo(
    () => ({ ...state.criteria, search: state.search }),
    [state.criteria, state.search]
  );

  // Expose clean action methods
  const openAddCustomer = () => dispatch({ type: "OPEN_MODAL", modal: "add" });
  const openEditCustomer = (customer: Customer) =>
    dispatch({ type: "OPEN_MODAL", modal: "edit", customer });
  const openViewCustomer = (customer: Customer) =>
    dispatch({ type: "OPEN_MODAL", modal: "view", customer });
  const openSingleDelete = (customer: Customer) =>
    dispatch({ type: "OPEN_MODAL", modal: "delete", customer });
  const openBulkDelete = () => dispatch({ type: "OPEN_MODAL", modal: "bulkDelete" });
  const closeModal = () => dispatch({ type: "CLOSE_MODAL" });

  const closeFilters = () => dispatch({ type: "CLOSE_FILTERS" });
  const resetFilters = () => dispatch({ type: "RESET_FILTERS" });
  const applyCriteria = (newCriteria: FilterCriteria) =>
    dispatch({ type: "SET_CRITERIA", payload: newCriteria });
  const updateSearch = (newSearch: string) =>
    dispatch({ type: "SET_SEARCH", payload: newSearch });
  const updatePage = (newPage: number) =>
    dispatch({ type: "SET_PAGE", payload: newPage });
  const updatePageSize = (newSize: number) =>
    dispatch({ type: "SET_PAGE_SIZE", payload: newSize });
  const handleSortChange = (field: SortField) =>
    dispatch({ type: "SET_SORT", payload: field });
  const handleToggleSelectAll = (customers: Customer[]) =>
    dispatch({ type: "TOGGLE_SELECT_ALL", payload: customers });
  const handleToggleSelect = (id: string) =>
    dispatch({ type: "TOGGLE_SELECT", payload: id });
  const clearSelection = () => dispatch({ type: "CLEAR_SELECTION" });

  return {
    // State values
    queryCriteria,
    uiCriteria,
    search: state.search,
    criteria: state.criteria,
    page: state.page,
    pageSize: state.pageSize,
    sortBy: state.sortBy,
    sortOrder: state.sortOrder,
    selectedIds: state.selectedIds,
    filterSidebarOpen: state.filterSidebarOpen,
    activeModal: state.activeModal,
    selectedCustomer: state.selectedCustomer,
    activeFilterCount,

    // Actions
    openAddCustomer,
    openEditCustomer,
    openViewCustomer,
    openSingleDelete,
    openBulkDelete,
    closeModal,
    toggleFilters,
    closeFilters,
    resetFilters,
    applyCriteria,
    updateSearch,
    updatePage,
    updatePageSize,
    handleSortChange,
    handleToggleSelectAll,
    handleToggleSelect,
    clearSelection,
  };
}
