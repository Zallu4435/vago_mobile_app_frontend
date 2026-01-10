import { z } from "zod";

export const createRecurringSchema = z.object({
    title: z.string().min(1, "Title is required"),
    amount: z.number({ required_error: "Amount is required" }).positive("Amount must be positive"),
    type: z.enum(["income", "expense"]),
    category: z.string().min(1, "Category is required"),
    repeat_interval: z.enum(["daily", "weekly", "monthly", "yearly"]).default("monthly"),
    next_date: z.union([z.string(), z.date()]),
    notes: z.string().optional().nullable(),
});
