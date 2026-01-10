import { client } from "./client";

export const recurringApi = {
    getAll: (userId) => client(`/recurring/${userId}`),
    create: (userId, data) => client(`/recurring/${userId}`, { method: "POST", body: data }),
    delete: (id) => client(`/recurring/${id}`, { method: "DELETE" }),
    materialize: (userId) => client(`/recurring/materialize/${userId}`, { method: "POST" }),
};
