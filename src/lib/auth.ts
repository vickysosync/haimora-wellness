import { useSyncExternalStore } from "react";

// DEMO ONLY: frontend credential check for client demonstration. Not production authentication.
export const DEMO_EMAIL = "admin@haimoraremedies.com";
export const DEMO_PASSWORD = "Haimora@#2005";
const KEY = "haimora-admin-session";
const listeners = new Set<() => void>();

export function login(email: string, password: string) {
  if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
    localStorage.setItem(KEY, JSON.stringify({ email: DEMO_EMAIL, at: Date.now() }));
    listeners.forEach((l) => l());
    return true;
  }
  return false;
}
export function logout() {
  localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}
/** null while not yet known (server render / hydration). */
export function useAdminSession(): boolean | null {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => localStorage.getItem(KEY) !== null,
    () => null,
  );
}
