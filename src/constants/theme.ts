export const Colors = {
  // Core palette — deep, quiet, sophisticated
  background: '#09090B',
  surface: '#131316',
  surfaceLight: '#1C1C21',
  card: 'rgba(255, 255, 255, 0.03)',
  cardBorder: 'rgba(255, 255, 255, 0.06)',

  // Brand — champagne gold, understated
  primary: '#C9A96E',
  primaryLight: '#DFC495',
  primaryMuted: 'rgba(201, 169, 110, 0.12)',
  secondary: '#8B8B9E',
  secondaryLight: '#A5A5B8',
  accent: '#C9A96E',
  accentLight: '#DFC495',

  // Semantic
  success: '#6ECC8E',
  error: '#CC6E6E',
  warning: '#CCB06E',

  // Text
  text: '#F5F5F7',
  textSecondary: '#8E8E93',
  textTertiary: '#48484A',
  textDark: '#1C1C1E',

  // Gradients — monochromatic, subtle
  gradientPrimary: ['#C9A96E', '#A68B4B'] as const,
  gradientSecondary: ['#2C2C30', '#1C1C21'] as const,
  gradientDark: ['#131316', '#09090B'] as const,
  gradientSurface: ['#1C1C21', '#09090B'] as const,
  gradientCelebration: ['#C9A96E', '#DFC495'] as const,

  // Glass — barely there
  glassBg: 'rgba(255, 255, 255, 0.03)',
  glassBorder: 'rgba(255, 255, 255, 0.06)',
  glassHighlight: 'rgba(255, 255, 255, 0.08)',
};

export const Typography = {
  hero: {
    fontSize: 34,
    fontWeight: '300' as const,
    letterSpacing: -0.5,
  },
  h1: {
    fontSize: 26,
    fontWeight: '300' as const,
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: 20,
    fontWeight: '400' as const,
    letterSpacing: -0.2,
  },
  h3: {
    fontSize: 17,
    fontWeight: '500' as const,
    letterSpacing: 0,
  },
  body: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  bodySmall: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
  caption: {
    fontSize: 11,
    fontWeight: '500' as const,
    lineHeight: 14,
    letterSpacing: 0.5,
  },
  button: {
    fontSize: 15,
    fontWeight: '500' as const,
    letterSpacing: 0.8,
  },
  buttonSmall: {
    fontSize: 13,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
  },
  label: {
    fontSize: 11,
    fontWeight: '500' as const,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
  massive: 64,
};

export const BorderRadius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  xxl: 22,
  full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  }),
};
