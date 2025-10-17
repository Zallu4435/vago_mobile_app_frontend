// react custom hook file

import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { API_URL } from "../constants/api";

export const useTransactions = (userId, filters = {}, pagination = { page: 1, limit: 20 }) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // useCallback is used for performance reasons, it will memoize the function
  const fetchTransactions = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.set("status", filters.status);
      if (filters.type) params.set("type", filters.type);
      if (filters.category) params.set("category", filters.category);
      if (filters.startDate) params.set("startDate", filters.startDate);
      if (filters.endDate) params.set("endDate", filters.endDate);
      if (filters.sort) params.set("sort", filters.sort);
      if (pagination.page) params.set("page", pagination.page);
      if (pagination.limit) params.set("limit", pagination.limit);

      const query = params.toString();
      const url = `${API_URL}/transactions/${userId}${query ? `?${query}` : ""}`;
      console.log("[FE] GET", url);
      const response = await fetch(url);
      console.log("[FE] RES", response.status, response.statusText, "ct=", response.headers.get("content-type"));
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok) {
        const errorBody = await response.text().catch(() => "");
        throw new Error(
          `Transactions request failed: ${response.status} ${response.statusText}${
            errorBody ? ` - ${errorBody}` : ""
          }`
        );
      }
      if (!contentType.includes("application/json")) {
        const errorBody = await response.text().catch(() => "");
        throw new Error(
          `Transactions expected JSON but received: ${contentType || "unknown"}${
            errorBody ? ` - ${errorBody.slice(0, 200)}` : ""
          }`
        );
      }
      const data = await response.json();
      
      // Handle paginated response
      if (data.transactions && data.total !== undefined) {
        if (pagination.page === 1) {
          setTransactions(data.transactions);
        } else {
          setTransactions(prev => [...prev, ...data.transactions]);
        }
        setTotalCount(data.total);
        setHasMore(data.transactions.length === pagination.limit);
      } else {
        // Fallback for non-paginated response
        setTransactions(data);
        setTotalCount(data.length);
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  }, [userId, filters.status, filters.type, filters.category, filters.startDate, filters.endDate, filters.sort, pagination.page, pagination.limit]);

  const fetchSummary = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filters.startDate) params.set("startDate", filters.startDate);
      if (filters.endDate) params.set("endDate", filters.endDate);
      const query = params.toString();
      const url = `${API_URL}/transactions/summary/${userId}${query ? `?${query}` : ""}`;
      console.log("[FE] GET", url);
      const response = await fetch(url);
      console.log("[FE] RES", response.status, response.statusText, "ct=", response.headers.get("content-type"));
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok) {
        const errorBody = await response.text().catch(() => "");
        throw new Error(
          `Summary request failed: ${response.status} ${response.statusText}${
            errorBody ? ` - ${errorBody}` : ""
          }`
        );
      }
      if (!contentType.includes("application/json")) {
        const errorBody = await response.text().catch(() => "");
        throw new Error(
          `Summary expected JSON but received: ${contentType || "unknown"}${
            errorBody ? ` - ${errorBody.slice(0, 200)}` : ""
          }`
        );
      }
      const data = await response.json();
      setSummary(data);
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  }, [userId, filters.startDate, filters.endDate]);

  const loadData = useCallback(async () => {
    if (!userId) return;

    setIsLoading(true);
    try {
      // can be run in parallel
      await Promise.all([fetchTransactions(), fetchSummary()]);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchTransactions, fetchSummary, userId]);

  const deleteTransaction = async (id) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete transaction");

      // Refresh data after deletion
      loadData();
      Alert.alert("Success", "Transaction deleted successfully");
    } catch (error) {
      console.error("Error deleting transaction:", error);
      Alert.alert("Error", error.message);
    }
  };

  const updateTransaction = async (id, body) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error("Failed to update transaction");
      await loadData();
    } catch (error) {
      console.error("Error updating transaction:", error);
      Alert.alert("Error", error.message);
    }
  };

  const loadMore = async () => {
    if (!hasMore || isLoading) return;
    
    const nextPage = pagination.page + 1;
    const nextPagination = { ...pagination, page: nextPage };
    
    try {
      const params = new URLSearchParams();
      if (filters.status) params.set("status", filters.status);
      if (filters.type) params.set("type", filters.type);
      if (filters.category) params.set("category", filters.category);
      if (filters.startDate) params.set("startDate", filters.startDate);
      if (filters.endDate) params.set("endDate", filters.endDate);
      if (filters.sort) params.set("sort", filters.sort);
      params.set("page", nextPage);
      params.set("limit", pagination.limit);

      const query = params.toString();
      const url = `${API_URL}/transactions/${userId}${query ? `?${query}` : ""}`;
      const response = await fetch(url);
      
      if (!response.ok) throw new Error("Failed to load more transactions");
      
      const data = await response.json();
      
      if (data.transactions && data.total !== undefined) {
        setTransactions(prev => [...prev, ...data.transactions]);
        setHasMore(data.transactions.length === pagination.limit);
      }
    } catch (error) {
      console.error("Error loading more transactions:", error);
    }
  };

  return { 
    transactions, 
    summary, 
    isLoading, 
    loadData, 
    deleteTransaction, 
    updateTransaction, 
    loadMore, 
    hasMore, 
    totalCount 
  };
};
