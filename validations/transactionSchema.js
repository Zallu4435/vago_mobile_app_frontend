import { z } from "zod";

export const createTransactionSchema = z.object({
    user_id: z.string().min(1, "User ID is required"),
    title: z.string().min(1, "Title is required"),
    amount: z.number({ required_error: "Amount is required" }),
    category: z.string().min(1, "Category is required"),
    type: z.enum(["income", "expense"]).optional(),
    date: z.union([z.string(), z.date()]).optional(),
    status: z.enum(["pending", "completed", "cancelled"]).optional(),
    notes: z.string().optional().nullable(),
});
