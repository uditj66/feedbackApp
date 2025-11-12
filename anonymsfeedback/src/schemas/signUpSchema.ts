import { z } from "zod";


export const usernameValidationSchema = z
  .string()
  .min(3, "Username must have atleast 3 characters")
  .max(20, "username shouldn't have more than 20 characters")
  .regex(
    /^[a-zA-Z0-9_]{3,20}$/,
    "username must not have any special characters "
  );

export const signUpSchema = z.object({
  username: usernameValidationSchema,
  email: z.string().email({ message: "Invalid E-mail" }),
  password: z.string().min(8, "Password must have atleat 8 characters"),
});
