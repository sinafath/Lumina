import { z } from "zod";

function checkoutDetailsSchema(requiredField: string) {
  return z.object({
    firstName: z.string().trim().min(1, requiredField),
    lastName: z.string().trim().min(1, requiredField),
    phoneNumber: z.string().trim().min(1, requiredField),
    specialRequests: z.string().trim().min(1, requiredField),
  });
}

export { checkoutDetailsSchema };
