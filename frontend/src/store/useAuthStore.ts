import { create } from "zustand";

interface User {
  email: string;
  token: string;
}

interface AuthState {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,

  login: (user) => {
    localStorage.setItem("token", user.token);
    set({ user });
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null });
  }
}));