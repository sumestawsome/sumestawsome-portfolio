import { SurfaceContext } from './useSurface';

/**
 * Penyedia konteks permukaan ('light' | 'dark') agar seluruh komponen UI
 * beradaptasi antara halaman publik (terang) dan CMS admin (gelap).
 */
export function SurfaceProvider({ surface = 'light', children }) {
  return <SurfaceContext.Provider value={surface}>{children}</SurfaceContext.Provider>;
}

export default SurfaceProvider;
