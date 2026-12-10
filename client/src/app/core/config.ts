/** API origin. Override at build time by editing this file or serving the API on the same origin. */
export const API_ORIGIN =
  (typeof window !== 'undefined' && (window as any).__API_ORIGIN__) || 'http://localhost:4000';
export const API = `${API_ORIGIN}/api`;
export const SITE_NAME = 'Alex Morgan';
