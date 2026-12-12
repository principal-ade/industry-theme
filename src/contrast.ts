/**
 * WCAG 2.x contrast evaluation for themes.
 *
 * Implements the relative-luminance / contrast-ratio formulas from
 * https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio and provides a
 * declarative audit of the meaningful foreground/background pairings in a
 * {@link Theme}. This is the deterministic, exhaustive counterpart to the
 * axe-core checks surfaced by `@storybook/addon-a11y`: axe only inspects text
 * that is actually rendered, whereas this audits every declared color role.
 */

import { compositeOver, contrastRatio } from './color';

import type { Theme } from './index';

export { parseColor, relativeLuminance, contrastRatio } from './color';

/** WCAG 2.x contrast thresholds. */
export const WCAG_THRESHOLDS = {
  /** Normal-size text (< 18pt, or < 14pt bold). */
  text: { AA: 4.5, AAA: 7 },
  /** Large text (>= 18pt, or >= 14pt bold). */
  large: { AA: 3, AAA: 4.5 },
  /** Non-text UI components & graphical objects (borders, icons, focus rings). */
  ui: { AA: 3, AAA: 3 },
} as const;

export type ContrastUse = keyof typeof WCAG_THRESHOLDS;
export type ContrastLevel = 'AAA' | 'AA' | 'fail';

/** Classify a ratio against the thresholds for a given use. */
export function gradeContrast(ratio: number, use: ContrastUse): ContrastLevel {
  const t = WCAG_THRESHOLDS[use];
  if (ratio >= t.AAA) return 'AAA';
  if (ratio >= t.AA) return 'AA';
  return 'fail';
}

type ColorKey = Exclude<keyof Theme['colors'], number | symbol>;

/** A foreground/background pairing to audit. */
export interface ContrastPair {
  label: string;
  fg: ColorKey;
  bg: ColorKey;
  use: ContrastUse;
}

/**
 * The meaningful color pairings every theme should satisfy. Text-on-surface
 * pairs require AA 4.5:1; borders/graphical roles require AA 3:1.
 */
export const CONTRAST_PAIRS: ContrastPair[] = [
  // Body & secondary text on the main surfaces
  { label: 'text on background', fg: 'text', bg: 'background', use: 'text' },
  { label: 'text on surface', fg: 'text', bg: 'surface', use: 'text' },
  { label: 'text on backgroundSecondary', fg: 'text', bg: 'backgroundSecondary', use: 'text' },
  { label: 'textSecondary on background', fg: 'textSecondary', bg: 'background', use: 'text' },
  { label: 'textTertiary on background', fg: 'textTertiary', bg: 'background', use: 'text' },
  { label: 'textMuted on background', fg: 'textMuted', bg: 'background', use: 'text' },

  // Text drawn on top of brand colors (e.g. button labels)
  { label: 'textOnPrimary on primary', fg: 'textOnPrimary', bg: 'primary', use: 'text' },
  { label: 'textOnSecondary on secondary', fg: 'textOnSecondary', bg: 'secondary', use: 'text' },
  { label: 'textOnAccent on accent', fg: 'textOnAccent', bg: 'accent', use: 'text' },

  // Brand color used as text/links/headings on the main background
  { label: 'primary on background', fg: 'primary', bg: 'background', use: 'large' },

  // Non-text UI: status colors and borders must clear 3:1
  { label: 'success on background', fg: 'success', bg: 'background', use: 'ui' },
  { label: 'warning on background', fg: 'warning', bg: 'background', use: 'ui' },
  { label: 'error on background', fg: 'error', bg: 'background', use: 'ui' },
  { label: 'info on background', fg: 'info', bg: 'background', use: 'ui' },
  { label: 'border on background', fg: 'border', bg: 'background', use: 'ui' },
  { label: 'border on surface', fg: 'border', bg: 'surface', use: 'ui' },

  // Semantic tokens: labels on solid status fills
  { label: 'textOnSuccess on success', fg: 'textOnSuccess', bg: 'success', use: 'text' },
  { label: 'textOnWarning on warning', fg: 'textOnWarning', bg: 'warning', use: 'text' },
  { label: 'textOnError on error', fg: 'textOnError', bg: 'error', use: 'text' },
  { label: 'textOnInfo on info', fg: 'textOnInfo', bg: 'info', use: 'text' },

  // Semantic tokens: status and brand colors used as text
  { label: 'successText on background', fg: 'successText', bg: 'background', use: 'text' },
  { label: 'warningText on background', fg: 'warningText', bg: 'background', use: 'text' },
  { label: 'errorText on background', fg: 'errorText', bg: 'background', use: 'text' },
  { label: 'infoText on background', fg: 'infoText', bg: 'background', use: 'text' },
  { label: 'successText on successBg', fg: 'successText', bg: 'successBg', use: 'text' },
  { label: 'warningText on warningBg', fg: 'warningText', bg: 'warningBg', use: 'text' },
  { label: 'errorText on errorBg', fg: 'errorText', bg: 'errorBg', use: 'text' },
  { label: 'infoText on infoBg', fg: 'infoText', bg: 'infoBg', use: 'text' },
  { label: 'primaryText on background', fg: 'primaryText', bg: 'background', use: 'text' },
  { label: 'primaryText on surface', fg: 'primaryText', bg: 'surface', use: 'text' },

  // Semantic tokens: body text on the translucent status and state surfaces
  { label: 'text on successBg', fg: 'text', bg: 'successBg', use: 'text' },
  { label: 'text on warningBg', fg: 'text', bg: 'warningBg', use: 'text' },
  { label: 'text on errorBg', fg: 'text', bg: 'errorBg', use: 'text' },
  { label: 'text on infoBg', fg: 'text', bg: 'infoBg', use: 'text' },
  { label: 'text on backgroundSelected', fg: 'text', bg: 'backgroundSelected', use: 'text' },
  { label: 'text on backgroundActive', fg: 'text', bg: 'backgroundActive', use: 'text' },

  // Semantic tokens: non-text UI
  { label: 'focusRing on background', fg: 'focusRing', bg: 'background', use: 'ui' },
  { label: 'borderStrong on background', fg: 'borderStrong', bg: 'background', use: 'ui' },
  { label: 'borderStrong on surface', fg: 'borderStrong', bg: 'surface', use: 'ui' },
];

export interface ContrastResult {
  pair: ContrastPair;
  fgColor: string;
  bgColor: string;
  ratio: number | null;
  /** Threshold required for AA at this pair's use. */
  required: number;
  level: ContrastLevel;
}

export interface ThemeContrastReport {
  results: ContrastResult[];
  /** Pairs that fail AA. */
  failures: ContrastResult[];
  /** True when every parseable pair clears AA. */
  passesAA: boolean;
}

/**
 * Run the full contrast audit for a single theme. Translucent colors are
 * flattened onto the theme's `background` before measuring.
 */
export function evaluateThemeContrast(theme: Theme): ThemeContrastReport {
  const { colors } = theme;
  const results: ContrastResult[] = CONTRAST_PAIRS.map((pair) => {
    const bgColor = compositeOver((colors[pair.bg] as string) ?? '', colors.background);
    const fgColor = compositeOver((colors[pair.fg] as string) ?? '', bgColor);
    const ratio = contrastRatio(fgColor, bgColor);
    const required = WCAG_THRESHOLDS[pair.use].AA;
    const level = ratio === null ? 'fail' : gradeContrast(ratio, pair.use);
    return { pair, fgColor, bgColor, ratio, required, level };
  });

  const failures = results.filter((r) => r.level === 'fail');
  return { results, failures, passesAA: failures.length === 0 };
}
