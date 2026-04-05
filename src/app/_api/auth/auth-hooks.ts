"use client";

import { useMutation } from "@tanstack/react-query";
import type { LoginInput, LoginResponse } from "./auth-schema";
import { loginEndpoint } from "./auth-endpoint";

type UseLoginOptions = {
  onSuccess?: (data: LoginResponse) => void;
  onError?: (error: Error) => void;
};

export function useLogin(options: UseLoginOptions = {}) {
  const { onSuccess, onError } = options;

  return useMutation({
    mutationKey: ["auth", "login"],
    mutationFn: (values: LoginInput) => loginEndpoint(values),
    onSuccess,
    onError,
  });
}

