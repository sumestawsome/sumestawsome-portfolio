import { createContext, useContext } from 'react';

export const ToastContext = createContext(null);

/**
 * Hook untuk memicu notifikasi Toast dari komponen manapun di dalam ToastProvider.
 */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast harus digunakan di dalam <ToastProvider>');
  }
  return ctx;
}
