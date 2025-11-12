import { z } from "zod";

export const messageSchema = z.object({
  content: z
    .string()
    .min(50, "message must have minimum of 50 characters")
    .max(300, "message can have maximum 300 characters"),
});
