import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { customerService, GetCustomersParams, GetCustomersResult } from "../services/customerService";
import { Customer, CustomerStatus, FilterCriteria, CreateCustomerPayload, UpdateCustomerPayload } from "../types/customer";

export const customerKeys = {
  all: ["customers"] as const,
  lists: () => [...customerKeys.all, "list"] as const,
  list: (params: GetCustomersParams) => [...customerKeys.lists(), params] as const,
};

export const filterKeys = {
  all: ["savedFilters"] as const,
};

export function useCustomers(params: GetCustomersParams = {}) {
  const queryClient = useQueryClient();

  const customersQuery = useQuery({
    queryKey: customerKeys.list(params),
    queryFn: () => customerService.getCustomers(params),
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateCustomerPayload) => customerService.createCustomer(data),
    onSuccess: (newCustomer) => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
      toast.success(`Customer "${newCustomer.name}" created successfully`);
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to create customer");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateCustomerPayload }) =>
      customerService.updateCustomer(id, payload),
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: customerKeys.list(params) });
      const previousData = queryClient.getQueryData<GetCustomersResult>(customerKeys.list(params));
      if (previousData) {
        queryClient.setQueryData<GetCustomersResult>(customerKeys.list(params), {
          ...previousData,
          customers: previousData.customers.map((c) =>
            c.id === id ? { ...c, ...payload, notes: c.notes } : c
          ),
        });
      }
      return { previousData };
    },
    onSuccess: (updated) => {
      toast.success(`Customer "${updated.name}" updated successfully`);
    },
    onError: (err: Error, _, context) => {
      if (context?.previousData) queryClient.setQueryData(customerKeys.list(params), context.previousData);
      toast.error(err.message || "Failed to update customer");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
    },
  });

  const addNoteMutation = useMutation({
    mutationFn: ({ customerId, text }: { customerId: string; text: string }) =>
      customerService.addNote(customerId, text),
    onMutate: async ({ customerId, text }) => {
      await queryClient.cancelQueries({ queryKey: customerKeys.list(params) });
      const previousData = queryClient.getQueryData<GetCustomersResult>(customerKeys.list(params));
      if (previousData) {
        queryClient.setQueryData<GetCustomersResult>(customerKeys.list(params), {
          ...previousData,
          customers: previousData.customers.map((c) =>
            c.id === customerId
              ? {
                  ...c,
                  notes: [
                    {
                      id: `note-temp-${Date.now()}`,
                      text,
                      createdAt: new Date().toISOString(),
                    },
                    ...c.notes,
                  ],
                }
              : c
          ),
        });
      }
      return { previousData };
    },
    onSuccess: () => {
      toast.success("Note added successfully");
    },
    onError: (err: Error, _, context) => {
      if (context?.previousData) queryClient.setQueryData(customerKeys.list(params), context.previousData);
      toast.error(err.message || "Failed to add note");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => customerService.deleteCustomer(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: customerKeys.list(params) });
      const previousData = queryClient.getQueryData<GetCustomersResult>(customerKeys.list(params));
      if (previousData) {
        queryClient.setQueryData<GetCustomersResult>(customerKeys.list(params), {
          ...previousData,
          customers: previousData.customers.filter((c) => c.id !== id),
          total: previousData.total - 1,
        });
      }
      return { previousData };
    },
    onSuccess: () => {
      toast.success("Customer removed successfully");
    },
    onError: (err: Error, _, context) => {
      if (context?.previousData) queryClient.setQueryData(customerKeys.list(params), context.previousData);
      toast.error(err.message || "Failed to delete customer");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
    },
  });

  const bulkDeleteMutation = useMutation({
    mutationFn: (ids: string[]) => customerService.bulkDeleteCustomers(ids),
    onMutate: async (ids) => {
      await queryClient.cancelQueries({ queryKey: customerKeys.list(params) });
      const previousData = queryClient.getQueryData<GetCustomersResult>(customerKeys.list(params));
      if (previousData) {
        queryClient.setQueryData<GetCustomersResult>(customerKeys.list(params), {
          ...previousData,
          customers: previousData.customers.filter((c) => !ids.includes(c.id)),
          total: previousData.total - ids.length,
        });
      }
      return { previousData };
    },
    onSuccess: (_, ids) => {
      toast.success(`Deleted ${ids.length} selected customers`);
    },
    onError: (err: Error, _, context) => {
      if (context?.previousData) queryClient.setQueryData(customerKeys.list(params), context.previousData);
      toast.error(err.message || "Failed to bulk delete customers");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
    },
  });

  const bulkUpdateStatusMutation = useMutation({
    mutationFn: ({ ids, status }: { ids: string[]; status: CustomerStatus }) =>
      customerService.bulkUpdateStatus(ids, status),
    onMutate: async ({ ids, status }) => {
      await queryClient.cancelQueries({ queryKey: customerKeys.list(params) });
      const previousData = queryClient.getQueryData<GetCustomersResult>(customerKeys.list(params));
      if (previousData) {
        queryClient.setQueryData<GetCustomersResult>(customerKeys.list(params), {
          ...previousData,
          customers: previousData.customers.map((c) =>
            ids.includes(c.id) ? { ...c, status } : c
          ),
        });
      }
      return { previousData };
    },
    onSuccess: (_, { ids, status }) => {
      toast.success(`Updated status for ${ids.length} customers to ${status}`);
    },
    onError: (err: Error, _, context) => {
      if (context?.previousData) queryClient.setQueryData(customerKeys.list(params), context.previousData);
      toast.error(err.message || "Failed to update customer status");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
    },
  });

  const reorderMutation = useMutation({
    mutationFn: (reorderedIds: string[]) => customerService.reorderCustomers(reorderedIds),
    onMutate: async (reorderedIds) => {
      await queryClient.cancelQueries({ queryKey: customerKeys.list(params) });

      const previousData = queryClient.getQueryData<GetCustomersResult>(customerKeys.list(params));

      if (previousData) {
        const idMap = new Map(reorderedIds.map((id, index) => [id, index]));
        const optimisticallyReordered = [...previousData.customers].sort((a, b) => {
          const orderA = idMap.has(a.id) ? idMap.get(a.id)! : a.order;
          const orderB = idMap.has(b.id) ? idMap.get(b.id)! : b.order;
          return orderA - orderB;
        });

        queryClient.setQueryData<GetCustomersResult>(customerKeys.list(params), {
          ...previousData,
          customers: optimisticallyReordered,
        });
      }

      return { previousData };
    },
    onError: (err, reorderedIds, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(customerKeys.list(params), context.previousData);
      }
      toast.error("Failed to save reordered list");
    },
    onSuccess: () => {
      toast.success("Customer order updated");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: customerKeys.all });
    },
  });

  return {
    ...customersQuery,
    createCustomer: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    updateCustomer: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    addNote: addNoteMutation.mutateAsync,
    isAddingNote: addNoteMutation.isPending,
    deleteCustomer: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    bulkDeleteCustomers: bulkDeleteMutation.mutateAsync,
    isBulkDeleting: bulkDeleteMutation.isPending,
    bulkUpdateStatus: bulkUpdateStatusMutation.mutateAsync,
    isBulkUpdating: bulkUpdateStatusMutation.isPending,
    reorderCustomers: reorderMutation.mutateAsync,
  };
}

export function useSavedFilters() {
  const queryClient = useQueryClient();

  const savedFiltersQuery = useQuery({
    queryKey: filterKeys.all,
    queryFn: () => customerService.getSavedFilters(),
  });

  const saveFilterMutation = useMutation({
    mutationFn: ({ name, criteria }: { name: string; criteria: FilterCriteria }) =>
      customerService.saveFilter(name, criteria),
    onSuccess: (newFilter) => {
      queryClient.invalidateQueries({ queryKey: filterKeys.all });
      toast.success(`Filter template "${newFilter.name}" saved`);
    },
    onError: (err: Error) => {
      toast.error(err.message || "Failed to save filter template");
    },
  });

  const deleteFilterMutation = useMutation({
    mutationFn: (id: string) => customerService.deleteSavedFilter(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: filterKeys.all });
      toast.success("Saved filter removed");
    },
  });

  return {
    savedFilters: savedFiltersQuery.data || [],
    isLoading: savedFiltersQuery.isLoading,
    saveFilter: saveFilterMutation.mutateAsync,
    isSaving: saveFilterMutation.isPending,
    deleteFilter: deleteFilterMutation.mutateAsync,
  };
}
