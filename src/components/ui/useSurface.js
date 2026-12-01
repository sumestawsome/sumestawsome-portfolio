import { createContext, useContext } from 'react';

export const SurfaceContext = createContext('light');

/**
 * Mengembalikan mode permukaan aktif, dengan dukungan override per komponen.
 */
export function useSurface(overrideSurface) {
  const ctxSurface = useContext(SurfaceContext);
  return overrideSurface || ctxSurface || 'light';
}
