/**
 * Light and dark counterparts of the same theme, for apps that follow the
 * operating system's appearance: `themePairs.iceTangerine[appearance]`.
 */

import {
  enterpriseLightTheme,
  enterpriseTheme,
  humanCentricDarkTheme,
  humanCentricTheme,
  iceTangerineDarkTheme,
  iceTangerineTheme,
  terminalLightTheme,
  terminalTheme,
} from './themes';

import type { Theme, ThemeAppearance } from './index';

/** One theme in each appearance, keyed by it. */
export type ThemePair = Record<ThemeAppearance, Theme>;

export const themePairs = {
  iceTangerine: { light: iceTangerineTheme, dark: iceTangerineDarkTheme },
  terminal: { light: terminalLightTheme, dark: terminalTheme },
  enterprise: { light: enterpriseLightTheme, dark: enterpriseTheme },
  humanCentric: { light: humanCentricTheme, dark: humanCentricDarkTheme },
} satisfies Record<string, ThemePair>;
