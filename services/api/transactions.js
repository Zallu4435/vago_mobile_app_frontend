import { client } from "./client";

export const transactionsApi = {
    create: (data) => client(`/transactions`, { method: "POST", body: data }),

    getAll: (userId, params = {}) => {
        const query = new URLSearchParams(params).toString();
        return client(`/transactions/${userId}${query ? `?${query}` : ""}`);
    },

    getSummary: (userId, params = {}) => {
        const query = new URLSearchParams(params).toString();
        return client(`/transactions/summary/${userId}${query ? `?${query}` : ""}`);
    },

    update: (id, data) => client(`/transactions/${id}`, { method: "PUT", body: data }),

    delete: (id) => client(`/transactions/${id}`, { method: "DELETE" }),
};
