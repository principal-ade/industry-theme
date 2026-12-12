# Theme UI Spec-Compliant Theme System

This directory contains a new Theme UI specification-compliant theme system for the PrincipleMD electron-react project.

## Files

- **`index.ts`** - Main theme configuration following Theme UI spec
- **`ThemeProvider.tsx`** - React context provider and useTheme hook
- **`utils.ts`** - Utility functions for working with theme values
- **`README.md`** - This documentation

## Usage

### 1. Wrap your app with the ThemeProvider

```tsx
import { ThemeProvider } from './theme/ThemeProvider';
import { theme } from './theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <YourApp />
    </ThemeProvider>
  );
}
```

### 2. Use the theme in components

```tsx
import { useTheme } from './theme/ThemeProvider';
import { getSpace, getFontSize } from './theme/utils';

function MyComponent() {
  const { theme } = useTheme();

  return (
    <div
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        padding: getSpace(theme, 4), // theme.space[4]
        fontSize: getFontSize(theme, 2), // theme.fontSizes[2]
      }}
    >
      This theme is {theme.appearance}.
    </div>
  );
}
```

### 3. Available theme properties

#### Colors

- `theme.colors.text` - Primary text color
- `theme.colors.background` - Primary background color
- `theme.colors.primary` - Primary brand color
- `theme.colors.secondary` - Secondary brand color
- `theme.colors.success` - Success state color
- `theme.colors.warning` - Warning state color
- `theme.colors.error` - Error state color
- `theme.colors.border` - Border color
- `theme.colors.backgroundSecondary` - Secondary background
- `theme.colors.textSecondary` - Secondary text color

#### Typography

- `theme.fonts.body` - Body font family
- `theme.fonts.heading` - Heading font family
- `theme.fonts.monospace` - Monospace font family
- `theme.fontSizes[0-9]` - Font size scale (12px to 96px)
- `theme.fontWeights.body` - Body font weight
- `theme.fontWeights.heading` - Heading font weight

#### Spacing & Layout

- `theme.space[0-8]` - Spacing scale (0px to 512px)
- `theme.radii[0-7]` - Border radius scale (0px to 24px)
- `theme.shadows[0-5]` - Box shadow scale
- `theme.breakpoints` - Responsive breakpoints

### 4. Utility functions

```tsx
import { getColor, getSpace, getFontSize, getRadius } from './theme/utils';

// Get theme values safely
const backgroundColor = getColor(theme, 'background');
const padding = getSpace(theme, 3); // theme.space[3]
const fontSize = getFontSize(theme, 2); // theme.fontSizes[2]
const borderRadius = getRadius(theme, 1); // theme.radii[1]
```

## Slate Sage reading theme

`slateSageTheme` keeps Slate Neon's dark surfaces and typography, with muted sage
(`#94bfa2`) for inline code and internal links and terracotta (`#cf987e`) for
primary text and external links. Its secondary/hover color is a softer terracotta,
and filled buttons use dark text. The package default remains Slate Neon.

```tsx
import { ThemeProvider, slateSageTheme } from '@principal-ade/industry-theme';

<ThemeProvider theme={slateSageTheme}>
  <ReadingSurface />
</ThemeProvider>;
```

## Slate Peach reading theme

`slatePeachTheme` is an alternative with soft green (`#7ccf9a`) accents and peach
(`#e6a080`) primary text and links. It retains Slate Sage's dark surfaces,
typography, and dark text on filled buttons. Slate Sage remains available unchanged;
the package default is still Slate Neon.

## Semantic color tokens

Tokens for the roles components used to improvise with hex literals, `rgba()`,
or alpha appended to a theme color. Every built-in theme sets all of them.

| Role                                     | Tokens                                                                | Use instead of                 |
| ---------------------------------------- | --------------------------------------------------------------------- | ------------------------------ |
| Label on a solid status fill             | `textOnSuccess`, `textOnWarning`, `textOnError`, `textOnInfo`         | `#fff` on `theme.colors.error` |
| Status or brand color as text or an icon | `successText`, `warningText`, `errorText`, `infoText`, `primaryText`  | `color: theme.colors.error`    |
| Subtle status surface                    | `successBg`, `warningBg`, `errorBg`, `infoBg`                         | `${theme.colors.error}15`      |
| Border of that surface                   | `successBorder`, `warningBorder`, `errorBorder`, `infoBorder`         | `${theme.colors.error}40`      |
| Selected row, pressed state              | `backgroundSelected`, `backgroundActive` (hover is `backgroundHover`) | `rgba(255,255,255,0.05)`       |
| Keyboard focus outline                   | `focusRing`                                                           | `theme.colors.primary`         |
| Hairline divider, control outline        | `borderSubtle`, `borderStrong`                                        | a single `border`              |
| Disabled control                         | `textDisabled`, `backgroundDisabled`                                  | `opacity: 0.5`                 |
| Modal scrim                              | `overlay`                                                             | `rgba(0,0,0,0.5)`              |

```tsx
const { theme } = useTheme();

<div style={{ background: theme.colors.errorBg, border: `1px solid ${theme.colors.errorBorder}` }}>
  <strong style={{ color: theme.colors.errorText }}>Error</strong> Deploy failed.
</div>;
```

The status surfaces and borders, `backgroundSelected`, `backgroundActive` and
`overlay` are translucent `rgba()` values, so they sit on any of the theme's
surfaces. Put body `text` on them. The rest are opaque.

### Writing a custom theme

Every token is required on the `Theme` type. To build a theme from base colors
alone, derive the tokens and then tune any you want by hand:

```ts
import {
  deriveSemanticColors,
  type Theme,
  type ThemeBaseColors,
} from '@principal-ade/industry-theme';

const base: ThemeBaseColors = { text: '#0c3741', background: '#dff1f5' /* ... */ };

const myTheme: Theme = {
  ...slateNeonTheme,
  colors: { ...base, ...deriveSemanticColors(base), errorBg: '#fde8e8' },
};
```

### Overriding colors

Several tokens depend on a base color: `errorBg` on `error`, `focusRing` and
`backgroundSelected` on `primary`, `borderStrong` on `border`, and so on. Change
base colors with `overrideColors`, `makeTheme` or `mergeThemes` and
the dependent tokens are derived again; a token you set by hand is kept.

```ts
// focusRing, backgroundSelected and primaryText follow the new primary
const custom = overrideColors(slateNeonTheme, { primary: '#22d3ee' });
```

Spreading `theme.colors` by hand does not do this and leaves those tokens at
the old values.

### Checking a theme

`evaluateThemeContrast(theme)` audits the token pairs along with the base ones,
and the Storybook has two views: **Themes / Contrast Report** for the audit and
**Themes / Semantic Tokens Impact** for a mock screen painted with and without
the tokens.

## Light and dark

Every theme declares `appearance: 'light' | 'dark'`, so a component can ask
whether it is on a dark theme without inspecting the background color.

A light and a dark look are two complete themes, not one theme with a mode.
Four themes come in both, exported as `themePairs`:

| Pair                      | Light                  | Dark                    |
| ------------------------- | ---------------------- | ----------------------- |
| `themePairs.iceTangerine` | `iceTangerineTheme`    | `iceTangerineDarkTheme` |
| `themePairs.terminal`     | `terminalLightTheme`   | `terminalTheme`         |
| `themePairs.enterprise`   | `enterpriseLightTheme` | `enterpriseTheme`       |
| `themePairs.humanCentric` | `humanCentricTheme`    | `humanCentricDarkTheme` |

```tsx
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const theme = themePairs.iceTangerine[prefersDark ? 'dark' : 'light'];

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

## Upgrading to 2.0

Every field of `Theme` is now required.

- `theme.colors` gains 25 required semantic tokens (above). A theme built by
  spreading a built-in one already has them. A theme written from scratch needs
  them added, most easily with `deriveSemanticColors`.
- `appearance` is a new required field.
- `backgroundDark`, `highlightBg`, `highlightBorder` and `fontScale` are
  required. Fallbacks such as `theme.colors.backgroundDark ?? theme.colors.background`
  can be deleted; built-in themes with no separate recessed surface set
  `backgroundDark` equal to `background`.
- `primaryBlade` is removed. Only the two Ice Tangerine themes set it.
- Color modes are removed: `theme.modes`, `addMode`, `getMode`, the
  `initialMode` prop of `ThemeProvider`, and `mode` / `setMode` from
  `useTheme()`. The three modes that existed are now themes of their own:
  `terminalLightTheme`, `enterpriseLightTheme`, `humanCentricDarkTheme`. Switch
  appearance by passing a different theme to `ThemeProvider`.
- `overrideColors`, `makeTheme` and `mergeThemes` re-derive semantic tokens that
  depend on an overridden base color.
- `mergeThemes` now carries `fontScale` through; it used to drop it.

## Migration from old theme

The new theme maintains backward compatibility with existing color property names:

```tsx
// Old usage (still works)
theme.colors.background;
theme.colors.primary;
theme.colors.textSecondary;

// New Theme UI spec additions
theme.fontSizes[2]; // instead of hardcoded values
theme.space[4]; // instead of hardcoded spacing
theme.radii[2]; // instead of hardcoded border radius
```

## Theme UI Specification Compliance

This theme follows the [Theme UI theme specification](https://theme-ui.com/theme-spec) which provides:

- Consistent scales for spacing, typography, and colors
- Responsive design support
- Component variant support
- Color mode handling
- Standard naming conventions

## Example Component

See `ThemeExample.tsx` for a comprehensive example showing all theme features.
