import type { LoginInput, LoginResponse } from "./auth-schema";
import { loginSchema } from "./auth-schema";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? process.env.API_BASE_URL ?? "";

const LOGIN_PATH = "/api/auth/login";

export async function loginEndpoint(input: LoginInput): Promise<LoginResponse> {
  const payload = loginSchema.parse(input);

  const response = await fetch(`${API_BASE_URL}${LOGIN_PATH}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Unable to login. Please try again.";

    try {
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };
      message = data.message ?? data.error ?? message;
    } catch {
      // ignore JSON parse errors and fall back to default message
    }

    throw new Error(message);
  }

  const data = (await response.json()) as LoginResponse;
  return data;
}

