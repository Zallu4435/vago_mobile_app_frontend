import { z } from "zod";

export const upsertBudgetSchema = z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/, "Month must be in YYYY-MM format"),
    total_limit: z
        .number({
            required_error: "Total limit is required",
            invalid_type_error: "Total limit must be a number",
        })
        .positive("Total limit must be a positive number"),
    category_limits: z.record(z.string(), z.number().positive()).optional(),
});
