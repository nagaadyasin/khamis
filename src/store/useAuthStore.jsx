 import { create } from "zustand";
import { useMutation } from "@tanstack/react-query";

export const useAuthStore = create((set, get) => ({
  email: "",
  password: "",
  userData: null,
  setEmail: (value) => set({ email: value }),
  setPassword: (value) => set({ password: value }),

  // Placeholder, real login will come from React Query hook
  loginSuccess: (data) => set({ userData: data }),
}));

// ✅ Custom React Query Hook
export const useLoginMutation = () => {
  const { email, password, loginSuccess } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Invalid credentials");

      return res.json();
    },
    onSuccess: (data) => {
      loginSuccess(data);
    },
  });
};
