/**
 * Collection of default themes for PrincipleMD
 */

import { Theme } from './index';

// Default theme for rendered markdown
export const defaultMarkdownTheme: Theme = {
  appearance: 'light',

  // Spacing scale
  space: [0, 4, 8, 16, 32, 64, 128, 256, 512],

  // Typography
  fonts: {
    body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    heading: '"Crimson Text", "Georgia", "Times New Roman", serif',
    monospace: '"Fira Code", "SF Mono", Monaco, Inconsolata, monospace',
  },
  fontSizes: [12, 14, 16, 18, 20, 24, 32, 48, 64, 96],
  fontScale: 1.0,
  fontWeights: {
    body: 400,
    heading: 600,
    bold: 700,
    light: 300,
    medium: 500,
    semibold: 600,
  },
  lineHeights: {
    body: 1.6,
    heading: 1.3,
    tight: 1.25,
    relaxed: 1.75,
  },

  // Layout
  breakpoints: ['640px', '768px', '1024px', '1280px'],
  sizes: [16, 32, 64, 128, 256, 512, 768, 1024, 1536],
  radii: [0, 2, 4, 6, 8, 12, 16, 24],
  shadows: [
    'none',
    '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  ],
  zIndices: [0, 1, 10, 20, 30, 40, 50],

  // Colors - Light, high-contrast theme
  colors: {
    text: '#1a1a1a',
    background: '#ffffff',
    primary: '#007acc',
    secondary: '#005a9e',
    accent: '#1a1a1a',
    highlight: '#e6f4fb',
    muted: '#f0f0f0',
    success: '#28a745',
    warning: '#ffc107',
    error: '#dc3545',
    info: '#17a2b8',
    border: '#e6e6e6',
    backgroundSecondary: '#f8f9fa',
    backgroundTertiary: '#e9ecef',
    backgroundLight: '#f7f7f7',
    backgroundDark: '#ffffff', // No separate recessed surface: same as background
    backgroundHover: '#f2f2f2',
    surface: '#ffffff',
    textSecondary: '#555555',
    textTertiary: '#888888',
    textMuted: '#aaaaaa',
    highlightBg: '#fff9c4',
    highlightBorder: '#fff389',

    // Text on primary background
    textOnPrimary: '#ffffff', // White text on blue primary
    // Text on secondary background
    textOnSecondary: '#ffffff', // White text on darker blue secondary
    // Text on accent background
    textOnAccent: '#ffffff', // White text on dark accent

    // Semantic tokens (see semanticTokens.ts)
    // Text on solid status fills
    textOnSuccess: '#1a1a1a',
    textOnWarning: '#1a1a1a',
    textOnError: '#ffffff',
    textOnInfo: '#1a1a1a',
    // Status and brand colors as text
    successText: '#1e7d34',
    warningText: '#8c6a04',
    errorText: '#c6303e',
    infoText: '#107181',
    primaryText: '#007acc',
    // Subtle status surfaces and their borders
    successBg: 'rgba(40, 167, 69, 0.12)',
    warningBg: 'rgba(255, 193, 7, 0.12)',
    errorBg: 'rgba(220, 53, 69, 0.12)',
    infoBg: 'rgba(23, 162, 184, 0.12)',
    successBorder: 'rgba(40, 167, 69, 0.45)',
    warningBorder: 'rgba(255, 193, 7, 0.45)',
    errorBorder: 'rgba(220, 53, 69, 0.45)',
    infoBorder: 'rgba(23, 162, 184, 0.45)',
    // Interaction states
    backgroundSelected: 'rgba(0, 122, 204, 0.14)',
    backgroundActive: 'rgba(26, 26, 26, 0.1)',
    focusRing: '#007acc',
    // Border strength
    borderSubtle: '#f3f3f3',
    borderStrong: '#949494',
    // Disabled controls and modal scrim
    textDisabled: '#989898',
    backgroundDisabled: '#ededed',
    overlay: 'rgba(26, 26, 26, 0.45)',
  },

  // Component variants
  buttons: {
    primary: {
      color: 'white',
      bg: 'primary',
      '&:hover': { bg: 'secondary' },
    },
    secondary: {
      color: 'primary',
      bg: 'transparent',
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: 'primary',
      '&:hover': { bg: 'highlight' },
    },
    ghost: {
      color: 'text',
      bg: 'transparent',
      '&:hover': { bg: 'backgroundHover' },
    },
  },
  text: {
    heading: {
      fontFamily: 'heading',
      fontWeight: 'heading',
      lineHeight: 'heading',
    },
    body: {
      fontFamily: 'body',
      fontWeight: 'body',
      lineHeight: 'body',
    },
    caption: {
      fontSize: 1,
      color: 'textSecondary',
    },
  },
  cards: {
    primary: {
      bg: 'surface',
      border: '1px solid',
      borderColor: 'border',
      borderRadius: 2,
    },
    secondary: {
      bg: 'backgroundSecondary',
      border: '1px solid',
      borderColor: 'border',
      borderRadius: 2,
    },
  },
};

// Default theme for terminals
export const defaultTerminalTheme: Theme = {
  appearance: 'dark',

  // Spacing scale
  space: [0, 4, 8, 16, 32, 64, 128, 256, 512],

  // Typography
  fonts: {
    body: '"Courier New", Courier, monospace',
    heading: '"Courier New", Courier, monospace',
    monospace: '"Courier New", Courier, monospace',
  },
  fontSizes: [12, 14, 16, 18, 20, 24, 32, 48, 64, 96],
  fontScale: 1.0,
  fontWeights: {
    body: 400,
    heading: 500,
    bold: 600,
    light: 300,
    medium: 500,
    semibold: 600,
  },
  lineHeights: {
    body: 1.4,
    heading: 1.2,
    tight: 1.3,
    relaxed: 1.6,
  },

  // Layout
  breakpoints: ['640px', '768px', '1024px', '1280px'],
  sizes: [16, 32, 64, 128, 256, 512, 768, 1024, 1536],
  radii: [0, 2, 4, 6, 8, 12, 16, 24],
  shadows: [
    'none',
    '0 0 5px rgba(255, 193, 7, 0.1)',
    '0 0 10px rgba(255, 193, 7, 0.15)',
    '0 0 15px rgba(255, 193, 7, 0.2)',
    '0 0 20px rgba(255, 193, 7, 0.25)',
    '0 0 30px rgba(255, 193, 7, 0.3)',
  ],
  zIndices: [0, 1, 10, 20, 30, 40, 50],

  // Colors - Amber on black retro terminal
  colors: {
    text: '#ffc107',
    background: '#000000',
    primary: '#ffc107',
    secondary: '#ffb300',
    accent: '#ffffff',
    highlight: '#1a1301',
    muted: '#1a1a1a',
    success: '#4caf50',
    warning: '#ff9800',
    error: '#f44336',
    info: '#2196f3',
    border: '#332701',
    backgroundSecondary: '#0a0a0a',
    backgroundTertiary: '#111111',
    backgroundLight: '#080600',
    backgroundDark: '#000000', // No separate recessed surface: same as background
    backgroundHover: '#0d0a00',
    surface: '#050505',
    textSecondary: '#e0e0e0',
    textTertiary: '#b0b0b0',
    textMuted: '#808080',
    highlightBg: '#332701',
    highlightBorder: '#664d03',

    // Text on primary background
    textOnPrimary: '#000000', // Black text on amber primary
    // Text on secondary background
    textOnSecondary: '#000000', // Black text on gold secondary
    // Text on accent background
    textOnAccent: '#000000', // Black text on white accent

    // Semantic tokens (see semanticTokens.ts)
    // Text on solid status fills
    textOnSuccess: '#000000',
    textOnWarning: '#000000',
    textOnError: '#000000',
    textOnInfo: '#000000',
    // Status and brand colors as text
    successText: '#4caf50',
    warningText: '#ff9800',
    errorText: '#f44336',
    infoText: '#2196f3',
    primaryText: '#ffc107',
    // Subtle status surfaces and their borders
    successBg: 'rgba(76, 175, 80, 0.16)',
    warningBg: 'rgba(255, 152, 0, 0.16)',
    errorBg: 'rgba(244, 67, 54, 0.16)',
    infoBg: 'rgba(33, 150, 243, 0.16)',
    successBorder: 'rgba(76, 175, 80, 0.5)',
    warningBorder: 'rgba(255, 152, 0, 0.5)',
    errorBorder: 'rgba(244, 67, 54, 0.5)',
    infoBorder: 'rgba(33, 150, 243, 0.5)',
    // Interaction states
    backgroundSelected: 'rgba(255, 193, 7, 0.2)',
    backgroundActive: 'rgba(255, 193, 7, 0.14)',
    focusRing: '#ffc107',
    // Border strength
    borderSubtle: '#1a1401',
    borderStrong: '#7a5d03',
    // Disabled controls and modal scrim
    textDisabled: '#735703',
    backgroundDisabled: '#140f01',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },

  // Component variants
  buttons: {
    primary: {
      color: 'black',
      bg: 'primary',
      borderWidth: 0,
      '&:hover': { bg: 'secondary' },
    },
    secondary: {
      color: 'primary',
      bg: 'transparent',
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: 'primary',
      '&:hover': { bg: 'highlight' },
    },
    ghost: {
      color: 'text',
      bg: 'transparent',
      '&:hover': { bg: 'backgroundHover' },
    },
  },
  text: {
    heading: {
      fontFamily: 'heading',
      fontWeight: 'heading',
      lineHeight: 'heading',
    },
    body: {
      fontFamily: 'body',
      fontWeight: 'body',
      lineHeight: 'body',
    },
    caption: {
      fontSize: 1,
      color: 'textSecondary',
    },
  },
  cards: {
    primary: {
      bg: 'surface',
      border: '1px solid',
      borderColor: 'border',
      borderRadius: 0,
    },
    secondary: {
      bg: 'backgroundSecondary',
      border: '1px solid',
      borderColor: 'border',
      borderRadius: 0,
    },
  },
};

// Default theme for file editors
export const defaultEditorTheme: Theme = {
  appearance: 'dark',

  // Spacing scale
  space: [0, 4, 8, 16, 32, 64, 128, 256, 512],

  // Typography - Using regal fonts (Inter body, Crimson Text headings)
  fonts: {
    body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    heading: '"Crimson Text", "Georgia", "Times New Roman", serif',
    monospace: '"Fira Code", "SF Mono", Monaco, Inconsolata, monospace',
  },
  fontSizes: [12, 14, 16, 18, 20, 24, 32, 48, 64, 96],
  fontScale: 1.0,
  fontWeights: {
    body: 400,
    heading: 600,
    bold: 700,
    light: 300,
    medium: 500,
    semibold: 600,
  },
  lineHeights: {
    body: 1.5,
    heading: 1.2,
    tight: 1.3,
    relaxed: 1.7,
  },

  // Layout
  breakpoints: ['640px', '768px', '1024px', '1280px'],
  sizes: [16, 32, 64, 128, 256, 512, 768, 1024, 1536],
  radii: [0, 2, 4, 6, 8, 12, 16, 24],
  shadows: [
    'none',
    '0 1px 2px rgba(0, 0, 0, 0.05)',
    '0 2px 4px rgba(0, 0, 0, 0.1)',
    '0 4px 8px rgba(0, 0, 0, 0.15)',
    '0 8px 16px rgba(0, 0, 0, 0.2)',
    '0 12px 24px rgba(0, 0, 0, 0.25)',
  ],
  zIndices: [0, 1, 10, 20, 30, 40, 50],

  // Colors - Dark theme for code editors
  colors: {
    text: '#d4d4d4',
    background: '#1e1e1e',
    primary: '#569cd6',
    secondary: '#408ac9',
    accent: '#c586c0',
    highlight: '#242b30',
    muted: '#2a2a2a',
    success: '#6a9955',
    warning: '#d18616',
    error: '#f44747',
    info: '#569cd6',
    border: '#343434',
    backgroundSecondary: '#252526',
    backgroundTertiary: '#333333',
    backgroundLight: '#252525',
    backgroundDark: '#1e1e1e', // No separate recessed surface: same as background
    backgroundHover: '#292929',
    surface: '#252526',
    textSecondary: '#cccccc',
    textTertiary: '#999999',
    textMuted: '#666666',
    highlightBg: '#4b4724',
    highlightBorder: '#78702a',

    // Text on primary background
    textOnPrimary: '#ffffff', // White text on blue primary
    // Text on secondary background
    textOnSecondary: '#ffffff', // White text on medium blue secondary
    // Text on accent background
    textOnAccent: '#ffffff', // White text on purple accent

    // Semantic tokens (see semanticTokens.ts)
    // Text on solid status fills
    textOnSuccess: '#1e1e1e',
    textOnWarning: '#1e1e1e',
    textOnError: '#1e1e1e',
    textOnInfo: '#1e1e1e',
    // Status and brand colors as text
    successText: '#79a366',
    warningText: '#d38c22',
    errorText: '#f66363',
    infoText: '#5ea1d8',
    primaryText: '#569cd6',
    // Subtle status surfaces and their borders
    successBg: 'rgba(106, 153, 85, 0.16)',
    warningBg: 'rgba(209, 134, 22, 0.16)',
    errorBg: 'rgba(244, 71, 71, 0.16)',
    infoBg: 'rgba(86, 156, 214, 0.16)',
    successBorder: 'rgba(106, 153, 85, 0.5)',
    warningBorder: 'rgba(209, 134, 22, 0.5)',
    errorBorder: 'rgba(244, 71, 71, 0.5)',
    infoBorder: 'rgba(86, 156, 214, 0.5)',
    // Interaction states
    backgroundSelected: 'rgba(86, 156, 214, 0.2)',
    backgroundActive: 'rgba(212, 212, 212, 0.14)',
    focusRing: '#569cd6',
    // Border strength
    borderSubtle: '#292929',
    borderStrong: '#747474',
    // Disabled controls and modal scrim
    textDisabled: '#707070',
    backgroundDisabled: '#2d2d2d',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },

  // Component variants
  buttons: {
    primary: {
      color: 'white',
      bg: 'primary',
      '&:hover': { bg: 'secondary' },
    },
    secondary: {
      color: 'primary',
      bg: 'transparent',
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: 'primary',
      '&:hover': { bg: 'highlight' },
    },
    ghost: {
      color: 'text',
      bg: 'transparent',
      '&:hover': { bg: 'backgroundHover' },
    },
  },
  text: {
    heading: {
      fontFamily: 'heading',
      fontWeight: 'heading',
      lineHeight: 'heading',
    },
    body: {
      fontFamily: 'body',
      fontWeight: 'body',
      lineHeight: 'body',
    },
    caption: {
      fontSize: 1,
      color: 'textSecondary',
    },
  },
  cards: {
    primary: {
      bg: 'surface',
      border: '1px solid',
      borderColor: 'border',
      borderRadius: 1,
    },
    secondary: {
      bg: 'backgroundSecondary',
      border: '1px solid',
      borderColor: 'border',
      borderRadius: 1,
    },
  },
};
