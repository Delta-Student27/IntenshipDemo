import api from "../../../services/axios";

import type {
  LoginPayload,
  SignupPayload,
  AuthResponse,
} from "../types/auth.types";

export const authApi = {
  login: async (
    payload: LoginPayload
  ): Promise<AuthResponse> => {
    const response =
      await api.post(
        "/auth/login",
        payload
      );

    return response.data;
  },

  signup: async (
    payload: SignupPayload
  ): Promise<AuthResponse> => {
    const response =
      await api.post(
        "/auth/signup",
        payload
      );

    return response.data;
  },

  getProfile: async () => {
    const response =
      await api.get(
        "/auth/profile"
      );

    return response.data;
  },

  logout: async () => {
    localStorage.removeItem(
      "token"
    );

    return Promise.resolve();
  },
};