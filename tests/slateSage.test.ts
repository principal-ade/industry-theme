import { describe, expect, test } from 'bun:test';

import defaultTheme, { contrastRatio, slateNeonTheme, slateSageTheme, theme } from '../src/index';

describe('Slate Sage', () => {
  test('is a separate named theme without changing Slate Neon or the package default', () => {
    expect(slateSageTheme).not.toBe(slateNeonTheme);
    expect(slateSageTheme.colors).not.toBe(slateNeonTheme.colors);
    expect(slateSageTheme.colors.primary).toBe('#cf987e');
    expect(slateSageTheme.colors.accent).toBe('#94bfa2');
    expect(slateNeonTheme.colors.primary).toBe('#F36F41');
    expect(slateNeonTheme.colors.accent).toBe('#00ff00');
    expect(theme).toBe(slateNeonTheme);
    expect(defaultTheme).toBe(slateNeonTheme);
  });

  test('retains the reading layout and uses coordinated semantic button colors', () => {
    expect(slateSageTheme.fonts).toEqual(slateNeonTheme.fonts);
    expect(slateSageTheme.fontSizes).toEqual(slateNeonTheme.fontSizes);
    expect(slateSageTheme.colors.background).toBe(slateNeonTheme.colors.background);
    expect(slateSageTheme.colors.backgroundDark).toBe(slateSageTheme.colors.background);
    expect(slateSageTheme.colors.highlightBorder).toBe(slateSageTheme.colors.primary);
    expect(slateSageTheme.buttons.primary.color).toBe(slateSageTheme.colors.textOnPrimary);
    expect(slateNeonTheme.buttons.primary.color).toBe('#ffffff');
  });

  test.each([
    ['primary', 'background'],
    ['primary', 'highlight'],
    ['accent', 'background'],
    ['accent', 'muted'],
    ['textOnPrimary', 'primary'],
    ['textOnSecondary', 'secondary'],
    ['textOnAccent', 'accent'],
  ] as const)('%s on %s passes AA for normal text', (foreground, background) => {
    const ratio = contrastRatio(
      slateSageTheme.colors[foreground],
      slateSageTheme.colors[background],
    );
    expect(ratio).not.toBeNull();
    expect(ratio ?? 0).toBeGreaterThanOrEqual(4.5);
  });
});
