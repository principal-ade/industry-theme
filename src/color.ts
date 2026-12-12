/**
 * Color math shared by the contrast audit and the semantic-token resolver.
 *
 * Kept free of any import from `./index` so both `contrast.ts` and
 * `semanticTokens.ts` can depend on it without a cycle.
 */

export type RGB = [number, number, number];
export type RGBA = [number, number, number, number];

/** Parse a CSS color string into [r, g, b, a] (0–255 channels, 0–1 alpha). */
export function parseColorWithAlpha(input: string): RGBA | null {
  if (!input) return null;
  const color = input.trim().toLowerCase();

  // #rgb / #rgba / #rrggbb / #rrggbbaa
  if (color.startsWith('#')) {
    let hex = color.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      hex = hex
        .split('')
        .map((c) => c + c)
        .join('');
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
      if ([r, g, b, a].some((n) => Number.isNaN(n))) return null;
      return [r, g, b, a];
    }
    return null;
  }

  // rgb(...) / rgba(...)
  const rgbMatch = color.match(/^rgba?\(([^)]+)\)$/);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(/[,/\s]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const channels = parts
      .slice(0, 3)
      .map((p) => (p.endsWith('%') ? Math.round((parseFloat(p) / 100) * 255) : parseFloat(p)));
    const alphaPart = parts[3];
    const a =
      alphaPart === undefined
        ? 1
        : alphaPart.endsWith('%')
          ? parseFloat(alphaPart) / 100
          : parseFloat(alphaPart);
    if ([...channels, a].some((n) => Number.isNaN(n))) return null;
    return [channels[0], channels[1], channels[2], Math.min(1, Math.max(0, a))];
  }

  return null;
}

/** Parse a CSS color string into an [r, g, b] triple in the 0–255 range. */
export function parseColor(input: string): RGB | null {
  const parsed = parseColorWithAlpha(input);
  return parsed ? [parsed[0], parsed[1], parsed[2]] : null;
}

/** Relative luminance per WCAG, from an [r, g, b] triple (0–255). */
export function relativeLuminance([r, g, b]: RGB): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * WCAG contrast ratio between two colors (1–21). Returns `null` if either
 * color cannot be parsed. Alpha is ignored; flatten translucent colors with
 * {@link compositeOver} first.
 */
export function contrastRatio(fg: string, bg: string): number | null {
  const a = parseColor(fg);
  const b = parseColor(bg);
  if (!a || !b) return null;
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const toHex = ([r, g, b]: RGB): string =>
  '#' +
  [r, g, b]
    .map((c) =>
      Math.round(Math.min(255, Math.max(0, c)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

/** Blend `amount` (0–1) of `to` into `from`, returning an opaque hex color. */
export function mixColors(from: string, to: string, amount: number): string {
  const a = parseColor(from);
  const b = parseColor(to);
  if (!a || !b) return from;
  return toHex([
    a[0] + (b[0] - a[0]) * amount,
    a[1] + (b[1] - a[1]) * amount,
    a[2] + (b[2] - a[2]) * amount,
  ]);
}

/** The same color at the given opacity, as an `rgba()` string. */
export function withAlpha(color: string, alpha: number): string {
  const rgb = parseColor(color);
  if (!rgb) return color;
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
}

/** Flatten a possibly translucent color onto an opaque backdrop, as hex. */
export function compositeOver(color: string, backdrop: string): string {
  const fg = parseColorWithAlpha(color);
  const bg = parseColor(backdrop);
  if (!fg) return color;
  if (!bg || fg[3] >= 1) return toHex([fg[0], fg[1], fg[2]]);
  const a = fg[3];
  return toHex([
    fg[0] * a + bg[0] * (1 - a),
    fg[1] * a + bg[1] * (1 - a),
    fg[2] * a + bg[2] * (1 - a),
  ]);
}

/** True when the color is closer to black than to white. */
export function isDarkColor(color: string): boolean {
  const rgb = parseColor(color);
  return rgb ? relativeLuminance(rgb) < 0.18 : false;
}
