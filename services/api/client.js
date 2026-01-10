import { API_URL } from "../../constants/api";

/**
 * Generic fetch wrapper to handle JSON bodies and error parsing
 */
export async function client(endpoint, { body, ...customConfig } = {}) {
    const headers = { "Content-Type": "application/json" };
    const config = {
        method: body ? "POST" : "GET",
        ...customConfig,
        headers: {
            ...headers,
            ...customConfig.headers,
        },
    };

    if (body) {
        config.body = JSON.stringify(body);
    }

    // Ensure endpoint starts with slash if not provided, or handle absolute URLs
    const url = endpoint.startsWith("http") ? endpoint : `${API_URL}${endpoint}`;

    const response = await fetch(url, config);
    const data = await response.json();

    if (response.ok) {
        return data;
    } else {
        throw new Error(data.message || data.error || "Something went wrong");
    }
}
