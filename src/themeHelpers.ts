import { overrideThemeColors } from './semanticTokens';

import type { Theme } from './index';

/**
 * Override colors in a theme with type checking
 */
export function overrideColors<T extends Theme>(theme: T, colors: Partial<T['colors']>): T {
  return {
    ...theme,
    colors: overrideThemeColors(theme.colors, colors),
  };
}

/**
 * Create a new theme by extending a base theme
 */
export function makeTheme<T extends Theme>(
  baseTheme: T,
  overrides: Partial<{
    colors: Partial<T['colors']>;
    fonts: Partial<T['fonts']>;
    fontSizes: T['fontSizes'];
    space: T['space'];
    radii: T['radii'];
  }>,
): T {
  return {
    ...baseTheme,
    ...overrides,
    colors: overrideThemeColors(baseTheme.colors, overrides.colors ?? {}),
    fonts: {
      ...baseTheme.fonts,
      ...overrides.fonts,
    },
  } as T;
}
