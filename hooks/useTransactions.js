import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { transactionsApi } from "../services/api/transactions";

export const useTransactions = (userId, filters = {}, pagination = { page: 1, limit: 20 }) => {
  const queryClient = useQueryClient();

  // Transactions Query
  const {
    data: transactionsData,
    isLoading: isTransactionsLoading,
    refetch: refetchTransactions
  } = useQuery({
    queryKey: ['transactions', userId, filters, pagination],
    queryFn: () => transactionsApi.getAll(userId, { ...filters, ...pagination }),
    enabled: !!userId,
    keepPreviousData: true, // Keep list while fetching new filter/page
  });

  // Summary Query
  // Only fetch summary if we have a userId
  const {
    data: summary = { balance: 0, income: 0, expenses: 0 },
    isLoading: isSummaryLoading,
    refetch: refetchSummary
  } = useQuery({
    queryKey: ['balance', userId, { start: filters.startDate, end: filters.endDate }],
    queryFn: () => transactionsApi.getSummary(userId, { startDate: filters.startDate, endDate: filters.endDate }),
    enabled: !!userId,
  });

  // Mutations
  const deleteMutation = useMutation({
    mutationFn: (id) => transactionsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions', userId] });
      queryClient.invalidateQueries({ queryKey: ['balance', userId] });
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => transactionsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions', userId] });
      queryClient.invalidateQueries({ queryKey: ['balance', userId] });
    }
  });

  // Normalize data (handle both paginated { transactions: [], total: N } and flat [] responses if backend varies)
  const transactions = transactionsData?.transactions || (Array.isArray(transactionsData) ? transactionsData : []);
  const totalCount = transactionsData?.total || transactions.length;

  return {
    transactions,
    summary,
    isLoading: isTransactionsLoading || isSummaryLoading,
    loadData: async () => {
      await Promise.all([refetchTransactions(), refetchSummary()]);
    },
    deleteTransaction: (id) => deleteMutation.mutate(id),
    updateTransaction: (id, data) => updateMutation.mutate({ id, data }),
    isDeleting: deleteMutation.isPending,
    isUpdating: updateMutation.isPending,
    totalCount
  };
};
