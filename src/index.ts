/**
 * Theme UI spec-compliant theme system for PrincipleMD
 * Based on https://theme-ui.com/theme-spec
 */

import type { SemanticColors } from './semanticTokens';
import { slateNeonTheme } from './themes';

// Component style variant types
type ButtonVariant = {
  color?: string;
  backgroundColor?: string;
  bg?: string; // Theme UI shorthand for backgroundColor
  borderColor?: string;
  borderWidth?: number;
  borderStyle?: string;
  padding?: string | number;
  fontSize?: number | string;
  fontWeight?: number;
  cursor?: string;
  '&:hover'?: Partial<ButtonVariant>;
  '&:active'?: Partial<ButtonVariant>;
  '&:disabled'?: Partial<ButtonVariant>;
};

type TextVariant = {
  fontSize?: number | string;
  fontWeight?: number | string;
  lineHeight?: number | string;
  color?: string;
  fontFamily?: string;
};

type CardVariant = {
  padding?: string | number;
  backgroundColor?: string;
  bg?: string; // Theme UI shorthand for backgroundColor
  borderRadius?: number;
  boxShadow?: string;
  border?: string;
  borderColor?: string;
};

/** The colors a theme is built from. Every one is required. */
export interface ThemeBaseColors {
  // Base colors
  text: string;
  background: string;
  primary: string;
  secondary: string;
  accent: string;
  highlight: string;
  muted: string;

  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;

  // Additional semantic colors for our use case
  border: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  backgroundLight: string;
  /** A recessed surface (inactive tabs, wells). Equal to `background` where a theme has none. */
  backgroundDark: string;
  backgroundHover: string;
  surface: string;
  textSecondary: string;
  textTertiary: string;
  textMuted: string;

  // Search highlight colors
  highlightBg: string;
  highlightBorder: string;

  // Text color for use on primary background (e.g., button text)
  textOnPrimary: string;
  // Text color for use on secondary background
  textOnSecondary: string;
  // Text color for use on accent background
  textOnAccent: string;
}

export type ThemeAppearance = 'light' | 'dark';

export interface Theme {
  /** Whether the theme is light or dark overall. */
  appearance: ThemeAppearance;

  // Scale values for consistent spacing
  space: number[];

  // Typography
  fonts: {
    body: string;
    heading: string;
    monospace: string;
  };

  fontSizes: number[];

  // Font scaling factor (1.0 = normal, 1.2 = 20% larger, 0.8 = 20% smaller)
  fontScale: number;

  fontWeights: {
    body: number;
    heading: number;
    bold: number;
    light: number;
    medium: number;
    semibold: number;
  };

  lineHeights: {
    body: number;
    heading: number;
    tight: number;
    relaxed: number;
  };

  // Layout
  breakpoints: string[];
  sizes: number[];
  radii: number[];
  shadows: string[];
  zIndices: number[];

  // Colors: base colors plus the semantic tokens. Every one is required.
  colors: ThemeBaseColors & SemanticColors;

  // Component variants (optional but useful)
  buttons: {
    primary: ButtonVariant;
    secondary: ButtonVariant;
    ghost: ButtonVariant;
  };

  text: {
    heading: TextVariant;
    body: TextVariant;
    caption: TextVariant;
  };

  cards: {
    primary: CardVariant;
    secondary: CardVariant;
  };
}

// Default theme - Slate Neon
export const theme: Theme = slateNeonTheme;

// Export all themes for direct access
export {
  terminalTheme,
  terminalLightTheme,
  regalTheme,
  matrixTheme,
  matrixMinimalTheme,
  slateTheme,
  slateNeonTheme,
  slateSageTheme,
  slatePeachTheme,
  slateGoldTheme,
  iceTangerineTheme,
  iceTangerineDarkTheme,
  enterpriseTheme,
  enterpriseLightTheme,
  neuralPulseTheme,
  humanCentricTheme,
  humanCentricDarkTheme,
  defaultMarkdownTheme,
  defaultEditorTheme,
  defaultTerminalTheme,
} from './themes';

/**
 * Scale font sizes in a theme by a given factor
 */
export function scaleThemeFonts(theme: Theme, scale: number): Theme {
  const currentScale = theme.fontScale;

  // Calculate effective scale (remove current scale and apply new scale)
  const effectiveScale = scale / currentScale;

  return {
    ...theme,
    fontSizes: theme.fontSizes.map((size) => Math.round(size * effectiveScale)),
    fontScale: scale,
  };
}

/**
 * Increase font scale by 10%
 */
export function increaseFontScale(theme: Theme): Theme {
  const currentScale = theme.fontScale;
  const newScale = Math.min(currentScale * 1.1, 2.0); // Cap at 200%
  return scaleThemeFonts(theme, newScale);
}

/**
 * Decrease font scale by 10%
 */
export function decreaseFontScale(theme: Theme): Theme {
  const currentScale = theme.fontScale;
  const newScale = Math.max(currentScale * 0.9, 0.5); // Floor at 50%
  return scaleThemeFonts(theme, newScale);
}

/**
 * Reset font scale to 100%
 */
export function resetFontScale(theme: Theme): Theme {
  return scaleThemeFonts(theme, 1.0);
}

// Export ThemeProvider and related utilities
export { ThemeProvider, useTheme, withTheme } from './ThemeProvider';

// Export theme utilities
export {
  getColor,
  getSpace,
  getFontSize,
  getRadius,
  getShadow,
  getZIndex,
  responsive,
  sx,
  createStyle,
  mergeThemes,
} from './utils';

// Export theme helper functions
export { overrideColors, makeTheme } from './themeHelpers';

// Export light/dark theme pairs
export { themePairs } from './themePairs';
export type { ThemePair } from './themePairs';

// Export ThemeShowcase component
export { ThemeShowcase } from './ThemeShowcase';
export type { ThemeShowcaseProps } from './ThemeShowcase';

// Export semantic tokens and the helpers for deriving and overriding them
export { SEMANTIC_COLOR_KEYS, deriveSemanticColors, overrideThemeColors } from './semanticTokens';
export type { SemanticColors, SemanticColorKey } from './semanticTokens';

// Export contrast evaluation utilities
export {
  WCAG_THRESHOLDS,
  CONTRAST_PAIRS,
  parseColor,
  relativeLuminance,
  contrastRatio,
  gradeContrast,
  evaluateThemeContrast,
} from './contrast';
export type {
  ContrastUse,
  ContrastLevel,
  ContrastPair,
  ContrastResult,
  ThemeContrastReport,
} from './contrast';

// Export ContrastReport component
export { ContrastReport } from './ContrastReport';
export type { ContrastReportProps } from './ContrastReport';

export default theme;
