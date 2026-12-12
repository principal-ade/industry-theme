import { describe, expect, test } from 'bun:test';

import { isDarkColor } from '../src/color';
import {
  SEMANTIC_COLOR_KEYS,
  contrastRatio,
  deriveSemanticColors,
  makeTheme,
  mergeThemes,
  overrideColors,
  defaultEditorTheme,
  defaultMarkdownTheme,
  defaultTerminalTheme,
  enterpriseTheme,
  evaluateThemeContrast,
  humanCentricTheme,
  iceTangerineDarkTheme,
  iceTangerineTheme,
  matrixMinimalTheme,
  matrixTheme,
  neuralPulseTheme,
  regalTheme,
  slateGoldTheme,
  slateNeonTheme,
  slatePeachTheme,
  slateSageTheme,
  slateTheme,
  terminalLightTheme,
  terminalTheme,
  themePairs,
  enterpriseLightTheme,
  humanCentricDarkTheme,
} from '../src/index';
import type { Theme } from '../src/index';

const themes: [string, Theme][] = [
  ['terminal', terminalTheme],
  ['terminalLight', terminalLightTheme],
  ['regal', regalTheme],
  ['matrix', matrixTheme],
  ['matrixMinimal', matrixMinimalTheme],
  ['slate', slateTheme],
  ['slateNeon', slateNeonTheme],
  ['slateSage', slateSageTheme],
  ['slatePeach', slatePeachTheme],
  ['slateGold', slateGoldTheme],
  ['iceTangerine', iceTangerineTheme],
  ['iceTangerineDark', iceTangerineDarkTheme],
  ['enterprise', enterpriseTheme],
  ['enterpriseLight', enterpriseLightTheme],
  ['neuralPulse', neuralPulseTheme],
  ['humanCentric', humanCentricTheme],
  ['humanCentricDark', humanCentricDarkTheme],
  ['defaultMarkdown', defaultMarkdownTheme],
  ['defaultEditor', defaultEditorTheme],
  ['defaultTerminal', defaultTerminalTheme],
];

const SEMANTIC_PAIR =
  /textOn(Success|Warning|Error|Info)|Bg|Selected|Active|focusRing|borderStrong/;

describe('semantic tokens', () => {
  test.each(themes)('%s sets every token', (_name, theme) => {
    const { colors } = theme;
    for (const key of SEMANTIC_COLOR_KEYS) {
      expect(typeof colors[key]).toBe('string');
      expect(colors[key].length).toBeGreaterThan(0);
    }
  });

  test.each(themes)('%s semantic pairs pass WCAG AA', (_name, theme) => {
    const failures = evaluateThemeContrast(theme)
      .failures.filter((r) => SEMANTIC_PAIR.test(r.pair.label))
      .map((r) => `${r.pair.label} = ${r.ratio?.toFixed(2)}`);
    expect(failures).toEqual([]);
  });

  test.each(themes)('%s hairline divider is visible on the background', (_name, theme) => {
    const { borderSubtle, background } = theme.colors;
    expect(contrastRatio(borderSubtle, background) ?? 0).toBeGreaterThanOrEqual(1.1);
  });

  test.each(themes)('%s carries every token, equal to the derived value', (_name, theme) => {
    // The values written into each theme are a snapshot of the derivation. If
    // this fails after changing the formula, regenerate them; if a value was
    // tuned by hand on purpose, list the exception here.
    const derived = deriveSemanticColors(theme.colors);
    for (const key of SEMANTIC_COLOR_KEYS) {
      expect(`${key}: ${theme.colors[key]}`).toBe(`${key}: ${derived[key]}`);
    }
  });

  test('deriveSemanticColors fills in the tokens of a theme written from base colors', () => {
    const base = { ...iceTangerineTheme.colors };
    for (const key of SEMANTIC_COLOR_KEYS) delete base[key];
    const colors = { ...base, ...deriveSemanticColors(base) };
    expect(colors).toEqual(iceTangerineTheme.colors);
  });

  test.each(themes)('%s sets every base field', (_name, theme) => {
    expect(typeof theme.fontScale).toBe('number');
    for (const key of ['backgroundDark', 'highlightBg', 'highlightBorder'] as const) {
      expect(typeof theme.colors[key]).toBe('string');
    }
  });

  test('override helpers re-derive tokens that depend on the changed color', () => {
    const custom = overrideColors(slateNeonTheme, { primary: '#22d3ee', error: '#ff00aa' });
    expect(custom.colors.backgroundSelected).toBe('rgba(34, 211, 238, 0.2)');
    expect(custom.colors.focusRing).toBe('#22d3ee');
    expect(custom.colors.errorBg).toBe('rgba(255, 0, 170, 0.16)');
    // Untouched roles keep their values.
    expect(custom.colors.successBg).toBe(slateNeonTheme.colors.successBg);

    expect(makeTheme(slateNeonTheme, { colors: { primary: '#22d3ee' } }).colors.focusRing).toBe(
      '#22d3ee',
    );
    expect(mergeThemes(slateNeonTheme, { colors: custom.colors }).colors.focusRing).toBe('#22d3ee');
  });

  test('override helpers keep hand-tuned and explicitly passed tokens', () => {
    const tuned = overrideColors(slateNeonTheme, { errorBg: '#330000' });
    expect(tuned.colors.errorBg).toBe('#330000');
    // errorBg no longer matches the derivation, so changing `error` leaves it alone.
    const moved = overrideColors(tuned, { error: '#ff00aa' });
    expect(moved.colors.errorBg).toBe('#330000');
    expect(moved.colors.errorBorder).toBe('rgba(255, 0, 170, 0.5)');
  });

  test.each(themes)('%s declares the appearance its background has', (_name, theme) => {
    expect(theme.appearance).toBe(isDarkColor(theme.colors.background) ? 'dark' : 'light');
  });

  test('theme pairs hold a light and a dark theme each', () => {
    for (const pair of Object.values(themePairs)) {
      expect(pair.light.appearance).toBe('light');
      expect(pair.dark.appearance).toBe('dark');
      expect(pair.light.fonts).toEqual(pair.dark.fonts);
    }
  });

  test('raw status colors as text are what the *Text tokens replace', () => {
    const { warning, warningText, background } = iceTangerineTheme.colors;
    expect(contrastRatio(warning, background) ?? 0).toBeLessThan(4.5);
    expect(contrastRatio(warningText, background) ?? 0).toBeGreaterThanOrEqual(4.5);
  });

  test('white on the Ice Tangerine status fills is what the tokens replace', () => {
    const { success, warning, textOnSuccess, textOnWarning } = iceTangerineTheme.colors;
    expect(contrastRatio('#ffffff', success) ?? 0).toBeLessThan(4.5);
    expect(contrastRatio('#ffffff', warning) ?? 0).toBeLessThan(4.5);
    expect(contrastRatio(textOnSuccess, success) ?? 0).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(textOnWarning, warning) ?? 0).toBeGreaterThanOrEqual(4.5);
  });
});
