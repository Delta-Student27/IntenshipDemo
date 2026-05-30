import { useMutation } from "@tanstack/react-query";

import { authApi } from "../api/authApi";

import { useAuthStore } from "../store/authStore";

import type {
  LoginPayload,
  SignupPayload,
  AuthResponse,
} from "../types/auth.types";

export default function useAuth() {
  const loginStore =
    useAuthStore(
      (state) => state.login
    );

  const loginMutation =
    useMutation<
      AuthResponse,
      Error,
      LoginPayload
    >({
      mutationFn: authApi.login,

      onSuccess: (data) => {
        loginStore(
          data.user,
          data.token
        );

        localStorage.setItem(
          "token",
          data.token
        );
      },
    });

  const signupMutation =
    useMutation<
      AuthResponse,
      Error,
      SignupPayload
    >({
      mutationFn: authApi.signup,

      onSuccess: (data) => {
        loginStore(
          data.user,
          data.token
        );

        localStorage.setItem(
          "token",
          data.token
        );
      },
    });

  return {
    loginMutation,
    signupMutation,
  };
}