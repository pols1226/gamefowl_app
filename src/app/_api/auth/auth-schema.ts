import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export type LoginResponseUser = {
  id: string;
  email: string;
  name?: string | null;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken?: string;
  user: LoginResponseUser;
};
