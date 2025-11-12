import { z } from "zod";


export const verificationCodeSchema = z.object({
  verifyCode: z.string().length(6,"Code must have 6 digits only"),
});