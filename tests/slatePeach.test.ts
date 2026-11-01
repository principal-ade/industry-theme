import { describe, expect, test } from 'bun:test';

import defaultTheme, {
  contrastRatio,
  slateNeonTheme,
  slatePeachTheme,
  slateSageTheme,
} from '../src/index';

describe('Slate Peach', () => {
  test('adds soft green and peach without changing Slate Sage or the default', () => {
    expect(slatePeachTheme).not.toBe(slateSageTheme);
    expect(slatePeachTheme.colors).not.toBe(slateSageTheme.colors);
    expect(slatePeachTheme.colors.primary).toBe('#e6a080');
    expect(slatePeachTheme.colors.accent).toBe('#7ccf9a');
    expect(slateSageTheme.colors.primary).toBe('#cf987e');
    expect(slateSageTheme.colors.accent).toBe('#94bfa2');
    expect(defaultTheme).toBe(slateNeonTheme);
  });

  test('keeps the reading layout and coordinated button colors', () => {
    expect(slatePeachTheme.fonts).toEqual(slateSageTheme.fonts);
    expect(slatePeachTheme.fontSizes).toEqual(slateSageTheme.fontSizes);
    expect(slatePeachTheme.colors.background).toBe(slateSageTheme.colors.background);
    expect(slatePeachTheme.colors.highlightBorder).toBe(slatePeachTheme.colors.primary);
    expect(slatePeachTheme.buttons.primary.color).toBe(slatePeachTheme.colors.textOnPrimary);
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
      slatePeachTheme.colors[foreground],
      slatePeachTheme.colors[background],
    );
    expect(ratio).not.toBeNull();
    expect(ratio ?? 0).toBeGreaterThanOrEqual(4.5);
  });
});
