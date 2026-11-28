import api from "../api/client";
import { API } from "../api/endpoints";

export interface LoginRequest {
  email: string;
  password: string;
}

export const authService = {
  async login(payload: LoginRequest) {
    const { data } = await api.post(API.AUTH.LOGIN, payload);
    return data;
  }
};