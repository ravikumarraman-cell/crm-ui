/**
 * Oneness UI Design System Tokens
 * Kailasa NGPT Oneness Design Tokens
 */

export const colors = {
  teal: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    500: '#00a4bd',
    600: '#008da3',
    700: '#0f766e',
  },
  orange: {
    500: '#ff5c35',
    600: '#ff451a',
  },
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  surface: {
    bg: '#f8fafc',
    card: '#ffffff',
    border: '#cbd5e1',
    borderLight: '#e2e8f0',
  },
} as const;

export const typography = {
  fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  sizes: {
    xs: '11px',
    sm: '12px',
    base: '13px',
    md: '14px',
    lg: '16px',
    xl: '20px',
  },
} as const;

export const radii = {
  sm: '4px',
  md: '6px',
  lg: '10px',
  pill: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  dropdown: '0 10px 25px -5px rgba(15, 23, 42, 0.15), 0 8px 10px -6px rgba(15, 23, 42, 0.1)',
  focusRing: '0 0 0 3px rgba(0, 164, 189, 0.25)',
} as const;

export const onenessTheme = {
  colors,
  typography,
  radii,
  shadows,
} as const;

export default onenessTheme;
