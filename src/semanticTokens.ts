/**
 * Semantic color tokens: the roles components kept improvising because the
 * theme had no name for them (text on status fills, status colors as text,
 * subtle status surfaces, interaction states, border strength, disabled,
 * modal scrim).
 *
 * Every token is required on {@link Theme}. {@link deriveSemanticColors}
 * computes a full set from a theme's base colors, for writing a new theme, and
 * {@link overrideThemeColors} keeps them in step when a base color changes.
 */

import {
  compositeOver,
  contrastRatio,
  isDarkColor,
  mixColors,
  parseColor,
  relativeLuminance,
  withAlpha,
} from './color';

import type { Theme, ThemeBaseColors } from './index';

export interface SemanticColors {
  // Text drawn on a solid status fill (badges, destructive/confirm buttons).
  textOnSuccess: string;
  textOnWarning: string;
  textOnError: string;
  textOnInfo: string;

  // A status or brand color used as text or an icon on the page. The raw
  // status colors are tuned as fills and often fail as text, most of all in
  // light themes. At least 4.5:1 on `background`, `surface` and the matching
  // `*Bg` surface.
  successText: string;
  warningText: string;
  errorText: string;
  infoText: string;
  /** `primary` as text or a link. At least 4.5:1 on `background` and `surface`. */
  primaryText: string;

  // Subtle status surfaces (callouts, inline alerts, tinted rows). Translucent,
  // so they sit correctly on any of the theme's surfaces. Body `text` goes on top.
  successBg: string;
  warningBg: string;
  errorBg: string;
  infoBg: string;

  // Borders for those status surfaces.
  successBorder: string;
  warningBorder: string;
  errorBorder: string;
  infoBorder: string;

  // Interaction states. `backgroundHover` already exists on the base theme.
  /** Selected row / active nav item. Translucent; body `text` goes on top. */
  backgroundSelected: string;
  /** Pressed state. Translucent. */
  backgroundActive: string;
  /** Keyboard focus outline. At least 3:1 against `background`. */
  focusRing: string;

  // Border strength, either side of the base `border`.
  /** Hairline dividers inside a surface. */
  borderSubtle: string;
  /** Input and control outlines. At least 3:1 against `background` and `surface`. */
  borderStrong: string;

  // Disabled controls. Use instead of `opacity`.
  textDisabled: string;
  backgroundDisabled: string;

  /** Modal scrim. */
  overlay: string;
}

export type SemanticColorKey = keyof SemanticColors;

export const SEMANTIC_COLOR_KEYS: SemanticColorKey[] = [
  'textOnSuccess',
  'textOnWarning',
  'textOnError',
  'textOnInfo',
  'successText',
  'warningText',
  'errorText',
  'infoText',
  'primaryText',
  'successBg',
  'warningBg',
  'errorBg',
  'infoBg',
  'successBorder',
  'warningBorder',
  'errorBorder',
  'infoBorder',
  'backgroundSelected',
  'backgroundActive',
  'focusRing',
  'borderSubtle',
  'borderStrong',
  'textDisabled',
  'backgroundDisabled',
  'overlay',
];

const luminance = (color: string): number => {
  const rgb = parseColor(color);
  return rgb ? relativeLuminance(rgb) : 0;
};

const ratio = (fg: string, bg: string): number => contrastRatio(fg, bg) ?? 1;

/**
 * Label color for a solid fill. White when it is readable (the conventional
 * look on a saturated fill), otherwise the theme's own dark ink, otherwise
 * whichever of black and white contrasts more.
 */
function textOnFill(fill: string, ink: string): string {
  if (ratio('#ffffff', fill) >= 4.5) return '#ffffff';
  if (ratio(ink, fill) >= 4.5) return ink;
  return ratio('#000000', fill) >= ratio('#ffffff', fill) ? '#000000' : '#ffffff';
}

/**
 * A color made readable as text: unchanged when it already clears 4.5:1 on
 * every given surface, otherwise pushed toward black (light themes) or white
 * (dark themes) in small steps until it does. Keeps the hue.
 */
function readableAsText(color: string, surfaces: string[], dark: boolean): string {
  const target = dark ? '#ffffff' : '#000000';
  for (let amount = 0; amount <= 1; amount += 0.05) {
    const candidate = amount === 0 ? color : mixColors(color, target, amount);
    if (surfaces.every((surface) => ratio(candidate, surface) >= 4.5)) return candidate;
  }
  return target;
}

/**
 * Derive the full semantic token set from a theme's base colors. Use it to
 * fill in the tokens of a new theme:
 * `colors: { ...base, ...deriveSemanticColors(base) }`.
 */
export function deriveSemanticColors(colors: ThemeBaseColors): SemanticColors {
  const dark = isDarkColor(colors.background);
  // The darker of text/background: the theme's own near-black.
  const ink =
    luminance(colors.text) < luminance(colors.background) ? colors.text : colors.background;

  const surfaceAlpha = dark ? 0.16 : 0.12;
  const borderAlpha = dark ? 0.5 : 0.45;

  const focusRing =
    [colors.primary, colors.accent].find((c) => ratio(c, colors.background) >= 3) ?? colors.text;

  // Walk the base border toward the text color until it clears 3:1 on both
  // the page background and the card surface.
  let borderStrong = colors.text;
  for (let amount = 0.3; amount < 1; amount += 0.05) {
    const candidate = mixColors(colors.border, colors.text, amount);
    if (ratio(candidate, colors.background) >= 3 && ratio(candidate, colors.surface) >= 3) {
      borderStrong = candidate;
      break;
    }
  }

  // A hairline still has to be visible. Halfway between `border` and
  // `background` is the default; where that vanishes use `border` itself, and
  // where even `border` matches the background use a faint tint of the text.
  const visible = (c: string) => ratio(c, colors.background) >= 1.1;
  const borderSubtle =
    [mixColors(colors.border, colors.background, 0.5), colors.border].find(visible) ??
    mixColors(colors.background, colors.text, 0.12);

  // Tint with the brand color, backing the tint off until body text on a
  // selected row still clears 4.5:1.
  let backgroundSelected = withAlpha(colors.primary, dark ? 0.2 : 0.14);
  for (const alpha of dark ? [0.2, 0.15, 0.1, 0.06] : [0.14, 0.1, 0.07, 0.04]) {
    backgroundSelected = withAlpha(colors.primary, alpha);
    if (ratio(colors.text, compositeOver(backgroundSelected, colors.background)) >= 4.5) break;
  }

  const successBg = withAlpha(colors.success, surfaceAlpha);
  const warningBg = withAlpha(colors.warning, surfaceAlpha);
  const errorBg = withAlpha(colors.error, surfaceAlpha);
  const infoBg = withAlpha(colors.info, surfaceAlpha);

  const pageSurfaces = [colors.background, colors.surface];
  const statusText = (color: string, bg: string) =>
    readableAsText(color, [...pageSurfaces, compositeOver(bg, colors.background)], dark);

  return {
    textOnSuccess: textOnFill(colors.success, ink),
    textOnWarning: textOnFill(colors.warning, ink),
    textOnError: textOnFill(colors.error, ink),
    textOnInfo: textOnFill(colors.info, ink),

    successText: statusText(colors.success, successBg),
    warningText: statusText(colors.warning, warningBg),
    errorText: statusText(colors.error, errorBg),
    infoText: statusText(colors.info, infoBg),
    primaryText: readableAsText(colors.primary, pageSurfaces, dark),

    successBg,
    warningBg,
    errorBg,
    infoBg,

    successBorder: withAlpha(colors.success, borderAlpha),
    warningBorder: withAlpha(colors.warning, borderAlpha),
    errorBorder: withAlpha(colors.error, borderAlpha),
    infoBorder: withAlpha(colors.info, borderAlpha),

    backgroundSelected,
    backgroundActive: withAlpha(colors.text, dark ? 0.14 : 0.1),
    focusRing,

    borderSubtle,
    borderStrong,

    textDisabled: mixColors(colors.text, colors.background, 0.55),
    backgroundDisabled: mixColors(colors.background, colors.text, 0.08),

    overlay: dark ? 'rgba(0, 0, 0, 0.6)' : withAlpha(ink, 0.45),
  };
}

/**
 * Apply color overrides to a set of theme colors, keeping the semantic tokens
 * in step. A token the overrides set is used as given. A token still holding
 * the value derived from the old base colors is derived again from the new
 * ones. A token that was hand-tuned (differs from the derived value) is kept.
 *
 * `overrideColors`, `makeTheme` and `mergeThemes` all go through this. Spreading a theme's colors by hand does not, and leaves any
 * token that depends on the overridden color stale.
 */
export function overrideThemeColors<C extends Theme['colors']>(base: C, overrides: Partial<C>): C {
  const next = { ...base, ...overrides } as C;
  const before = deriveSemanticColors(base);
  const after = deriveSemanticColors(next);
  for (const key of SEMANTIC_COLOR_KEYS) {
    if (typeof overrides[key] === 'string') continue;
    if (base[key] === before[key]) {
      (next as Theme['colors'])[key] = after[key];
    }
  }
  return next;
}
