export type ThemeMode = 'light' | 'dark';

export interface M3ColorTokens {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  surface: string;
  surfaceDim: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
}

export const M3_GREEN_SCHEME: Record<ThemeMode, M3ColorTokens> = {
  light: {
    primary: '#316A42',
    onPrimary: '#FFFFFF',
    primaryContainer: '#B3F1BF',
    onPrimaryContainer: '#00210C',
    secondary: '#4F6353',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#D2E8D4',
    onSecondaryContainer: '#0D1F13',
    tertiary: '#3A6470',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#BEEAF7',
    onTertiaryContainer: '#001F27',
    surface: '#F7FBF5',
    surfaceDim: '#D7DBD5',
    surfaceContainerLowest: '#FFFFFF',
    surfaceContainerLow: '#F1F5EE',
    surfaceContainer: '#EBEFE9',
    surfaceContainerHigh: '#E5E9E3',
    surfaceContainerHighest: '#E0E4DD',
    onSurface: '#181D19',
    onSurfaceVariant: '#414941',
    outline: '#717971',
    outlineVariant: '#C1C9BF',
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',
  },
  dark: {
    primary: '#97D4A4',
    onPrimary: '#003919',
    primaryContainer: '#16512C',
    onPrimaryContainer: '#B3F1BF',
    secondary: '#B6CCB8',
    onSecondary: '#223527',
    secondaryContainer: '#384B3C',
    onSecondaryContainer: '#D2E8D4',
    tertiary: '#A2CEDB',
    onTertiary: '#023641',
    tertiaryContainer: '#214C58',
    onTertiaryContainer: '#BEEAF7',
    surface: '#101511',
    surfaceDim: '#101511',
    surfaceContainerLowest: '#0B0F0C',
    surfaceContainerLow: '#181D19',
    surfaceContainer: '#1C211D',
    surfaceContainerHigh: '#262B27',
    surfaceContainerHighest: '#313631',
    onSurface: '#E0E4DD',
    onSurfaceVariant: '#C1C9BF',
    outline: '#8B938A',
    outlineVariant: '#414941',
    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',
  },
};

export function applyM3ThemeToDocument(mode: ThemeMode): void {
  const tokens = M3_GREEN_SCHEME[mode];
  const root = document.documentElement;

  if (mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const tokenMap: Record<string, string> = {
    '--md-sys-color-primary': tokens.primary,
    '--md-sys-color-on-primary': tokens.onPrimary,
    '--md-sys-color-primary-container': tokens.primaryContainer,
    '--md-sys-color-on-primary-container': tokens.onPrimaryContainer,
    '--md-sys-color-secondary': tokens.secondary,
    '--md-sys-color-on-secondary': tokens.onSecondary,
    '--md-sys-color-secondary-container': tokens.secondaryContainer,
    '--md-sys-color-on-secondary-container': tokens.onSecondaryContainer,
    '--md-sys-color-tertiary': tokens.tertiary,
    '--md-sys-color-on-tertiary': tokens.onTertiary,
    '--md-sys-color-tertiary-container': tokens.tertiaryContainer,
    '--md-sys-color-on-tertiary-container': tokens.onTertiaryContainer,
    '--md-sys-color-surface': tokens.surface,
    '--md-sys-color-surface-dim': tokens.surfaceDim,
    '--md-sys-color-surface-container-lowest': tokens.surfaceContainerLowest,
    '--md-sys-color-surface-container-low': tokens.surfaceContainerLow,
    '--md-sys-color-surface-container': tokens.surfaceContainer,
    '--md-sys-color-surface-container-high': tokens.surfaceContainerHigh,
    '--md-sys-color-surface-container-highest': tokens.surfaceContainerHighest,
    '--md-sys-color-on-surface': tokens.onSurface,
    '--md-sys-color-on-surface-variant': tokens.onSurfaceVariant,
    '--md-sys-color-outline': tokens.outline,
    '--md-sys-color-outline-variant': tokens.outlineVariant,
    '--md-sys-color-error': tokens.error,
    '--md-sys-color-on-error': tokens.onError,
    '--md-sys-color-error-container': tokens.errorContainer,
    '--md-sys-color-on-error-container': tokens.onErrorContainer,
  };

  Object.entries(tokenMap).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
}
