import { z } from "zod";

export const registerSchemaExchange = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  dateOfBirth: z
      .string()
      .min(1, "Date of birth is required")
      .refine(
        (date) => !isNaN(Date.parse(date)),
        "Invalid date"
      ),
  gender: z.string().min(1, "Please select a gender"),
  role: z.string().min(1, "Please select a role"),
  
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type RegisterSchemaTypeExchange = z.infer<typeof registerSchemaExchange>;