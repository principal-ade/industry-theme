import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import { compositeOver, contrastRatio } from './color';
import { gradeContrast } from './contrast';
import {
  terminalTheme,
  regalTheme,
  matrixTheme,
  matrixMinimalTheme,
  slateTheme,
  slateNeonTheme,
  slateSageTheme,
  slatePeachTheme,
  slateGoldTheme,
  iceTangerineTheme,
  iceTangerineDarkTheme,
  enterpriseTheme,
  neuralPulseTheme,
  humanCentricTheme,
  defaultMarkdownTheme,
  defaultEditorTheme,
  defaultTerminalTheme,
  terminalLightTheme,
  enterpriseLightTheme,
  humanCentricDarkTheme,
} from './themes';

import type { Theme } from './index';

/**
 * The same mock screen painted twice with one theme.
 *
 * Before: the values components improvise today because the theme has no token
 * for the role (white on status fills, alpha appended to a theme color, white
 * `rgba()` overlays, `opacity` for disabled, a single `border`).
 *
 * After: the theme's semantic tokens.
 */

const THEMES: Record<string, Theme> = {
  'Ice Tangerine': iceTangerineTheme,
  'Ice Tangerine Dark': iceTangerineDarkTheme,
  'Slate Neon': slateNeonTheme,
  'Slate Sage': slateSageTheme,
  'Slate Peach': slatePeachTheme,
  'Slate Gold': slateGoldTheme,
  Slate: slateTheme,
  Terminal: terminalTheme,
  'Terminal Light': terminalLightTheme,
  Regal: regalTheme,
  Matrix: matrixTheme,
  'Matrix Minimal': matrixMinimalTheme,
  Enterprise: enterpriseTheme,
  'Enterprise Light': enterpriseLightTheme,
  'Neural Pulse': neuralPulseTheme,
  'Human-Centric': humanCentricTheme,
  'Human-Centric Dark': humanCentricDarkTheme,
  'Default Markdown': defaultMarkdownTheme,
  'Default Editor': defaultEditorTheme,
  'Default Terminal': defaultTerminalTheme,
};

type Status = 'success' | 'warning' | 'error' | 'info';
const STATUSES: Status[] = ['success', 'warning', 'error', 'info'];

/** Every color decision the mock makes that has no base-theme token. */
interface Paint {
  /** Label on a solid status fill. */
  onStatus: (s: Status) => string;
  /** A status color used as text on the page. */
  statusText: (s: Status) => string;
  /** The brand color used as link text. */
  link: string;
  statusBg: (s: Status) => string;
  statusBorder: (s: Status) => string;
  rowHover: string;
  rowSelected: string;
  rowPressed: string;
  focusRing: string;
  divider: string;
  inputBorder: string;
  disabled: React.CSSProperties;
  overlay: string;
}

/** What components do today, taken from the patterns counted in electron-app. */
function paintBefore({ colors }: Theme): Paint {
  return {
    onStatus: () => '#ffffff',
    statusText: (s) => colors[s],
    link: colors.primary,
    statusBg: (s) => `${colors[s]}15`,
    statusBorder: (s) => `${colors[s]}40`,
    rowHover: 'rgba(255, 255, 255, 0.05)',
    rowSelected: `${colors.primary}20`,
    rowPressed: 'rgba(255, 255, 255, 0.1)',
    focusRing: colors.primary,
    divider: colors.border,
    inputBorder: colors.border,
    disabled: { backgroundColor: colors.border, color: colors.text, opacity: 0.5 },
    overlay: 'rgba(0, 0, 0, 0.5)',
  };
}

export function paintAfter({ colors }: Theme): Paint {
  return {
    onStatus: (s) =>
      ({
        success: colors.textOnSuccess,
        warning: colors.textOnWarning,
        error: colors.textOnError,
        info: colors.textOnInfo,
      })[s],
    statusText: (s) =>
      ({
        success: colors.successText,
        warning: colors.warningText,
        error: colors.errorText,
        info: colors.infoText,
      })[s],
    link: colors.primaryText,
    statusBg: (s) =>
      ({
        success: colors.successBg,
        warning: colors.warningBg,
        error: colors.errorBg,
        info: colors.infoBg,
      })[s],
    statusBorder: (s) =>
      ({
        success: colors.successBorder,
        warning: colors.warningBorder,
        error: colors.errorBorder,
        info: colors.infoBorder,
      })[s],
    rowHover: colors.backgroundHover,
    rowSelected: colors.backgroundSelected,
    rowPressed: colors.backgroundActive,
    focusRing: colors.focusRing,
    divider: colors.borderSubtle,
    inputBorder: colors.borderStrong,
    disabled: { backgroundColor: colors.backgroundDisabled, color: colors.textDisabled },
    overlay: colors.overlay,
  };
}

const STATUS_LABEL: Record<Status, string> = {
  success: 'Resolved',
  warning: 'Degraded',
  error: 'Failed',
  info: 'Queued',
};

const NAV: { label: string; state: 'rest' | 'hover' | 'selected' | 'pressed' }[] = [
  { label: 'Overview', state: 'rest' },
  { label: 'Deployments', state: 'hover' },
  { label: 'Incidents', state: 'selected' },
  { label: 'Settings', state: 'pressed' },
];

export const MockApp: React.FC<{ theme: Theme; paint: Paint }> = ({ theme, paint }) => {
  const c = theme.colors;
  const radius = theme.radii[2];
  const label: React.CSSProperties = {
    fontSize: 11,
    color: c.textSecondary,
    marginBottom: 6,
    display: 'block',
  };
  const input: React.CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '7px 10px',
    fontSize: 13,
    fontFamily: theme.fonts.body,
    borderRadius: radius,
    border: `1px solid ${paint.inputBorder}`,
    backgroundColor: c.background,
    color: c.text,
  };
  const button: React.CSSProperties = {
    padding: '7px 14px',
    fontSize: 13,
    fontWeight: 600,
    fontFamily: theme.fonts.body,
    borderRadius: radius,
    border: 'none',
  };
  const rowBg = {
    rest: 'transparent',
    hover: paint.rowHover,
    selected: paint.rowSelected,
    pressed: paint.rowPressed,
  };

  return (
    <div
      style={{
        display: 'flex',
        fontFamily: theme.fonts.body,
        color: c.text,
        backgroundColor: c.background,
        border: `1px solid ${paint.divider}`,
        borderRadius: theme.radii[3],
        overflow: 'hidden',
      }}
    >
      {/* Sidebar: interaction states, forced so they show without a pointer */}
      <div
        style={{
          width: 172,
          flexShrink: 0,
          padding: 10,
          backgroundColor: c.surface,
          borderRight: `1px solid ${paint.divider}`,
        }}
      >
        {NAV.map((item) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '7px 10px',
              marginBottom: 2,
              fontSize: 13,
              borderRadius: radius,
              backgroundColor: rowBg[item.state],
            }}
          >
            <span>{item.label}</span>
            <span style={{ fontSize: 10, color: c.textSecondary }}>
              {item.state === 'rest' ? '' : item.state}
            </span>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, minWidth: 0, padding: 16 }}>
        {/* Solid status fills with a label on top */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {STATUSES.map((s) => (
            <span
              key={s}
              style={{
                padding: '3px 10px',
                fontSize: 12,
                fontWeight: 600,
                borderRadius: 999,
                backgroundColor: c[s],
                color: paint.onStatus(s),
              }}
            >
              {STATUS_LABEL[s]}
            </span>
          ))}
        </div>

        {/* Status and brand colors used as text on the page */}
        <div style={{ display: 'flex', gap: 14, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
          <span style={{ color: paint.statusText('success') }}>41 passed</span>
          <span style={{ color: paint.statusText('warning') }}>3 flaky</span>
          <span style={{ color: paint.statusText('error') }}>2 failed</span>
          <span style={{ color: paint.statusText('info') }}>1 queued</span>
          <span style={{ color: paint.link, textDecoration: 'underline' }}>View logs</span>
        </div>

        {/* Subtle status surfaces */}
        {(['error', 'warning'] as Status[]).map((s) => (
          <div
            key={s}
            style={{
              padding: '8px 12px',
              marginBottom: 8,
              fontSize: 13,
              borderRadius: radius,
              backgroundColor: paint.statusBg(s),
              border: `1px solid ${paint.statusBorder(s)}`,
            }}
          >
            <strong style={{ color: paint.statusText(s), marginRight: 6 }}>
              {s === 'error' ? 'Error' : 'Warning'}
            </strong>
            {s === 'error'
              ? 'Deploy 4812 failed: health check timed out.'
              : 'Two regions are running a stale build.'}
          </div>
        ))}

        <div style={{ height: 1, backgroundColor: paint.divider, margin: '14px 0' }} />

        {/* Inputs: outline strength, focus ring, disabled */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <div>
            <span style={label}>Service</span>
            <div style={input}>api-gateway</div>
          </div>
          <div>
            <span style={label}>Region (focused)</span>
            <div style={{ ...input, outline: `2px solid ${paint.focusRing}`, outlineOffset: 1 }}>
              us-east-1
            </div>
          </div>
          <div>
            <span style={label}>Owner (disabled)</span>
            <div style={{ ...input, ...paint.disabled }}>platform</div>
          </div>
        </div>

        {/* Buttons on brand and status fills */}
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          <span style={{ ...button, backgroundColor: c.primary, color: c.textOnPrimary }}>
            Save
          </span>
          <span style={{ ...button, backgroundColor: c.success, color: paint.onStatus('success') }}>
            Approve
          </span>
          <span style={{ ...button, backgroundColor: c.error, color: paint.onStatus('error') }}>
            Roll back
          </span>
          <span style={{ ...button, ...paint.disabled }}>Disabled</span>
        </div>

        {/* Modal scrim over page content */}
        <div
          style={{
            position: 'relative',
            marginTop: 16,
            height: 132,
            borderRadius: radius,
            border: `1px solid ${paint.divider}`,
            overflow: 'hidden',
          }}
        >
          <div style={{ padding: 12, fontSize: 12, color: c.textSecondary, lineHeight: 1.7 }}>
            Deploy 4811 succeeded in 3m 12s. Deploy 4812 started by the release bot and failed its
            health check after 90 seconds. Traffic stayed on 4811. Deploy 4813 is queued behind a
            manual approval.
          </div>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: paint.overlay,
            }}
          >
            <div
              style={{
                padding: '12px 14px',
                borderRadius: theme.radii[3],
                backgroundColor: c.surface,
                border: `1px solid ${paint.divider}`,
                boxShadow: theme.shadows[3],
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>
                Roll back to deploy 4811?
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <span
                  style={{
                    ...button,
                    padding: '5px 12px',
                    backgroundColor: 'transparent',
                    color: c.text,
                    border: `1px solid ${paint.inputBorder}`,
                  }}
                >
                  Cancel
                </span>
                <span
                  style={{
                    ...button,
                    padding: '5px 12px',
                    backgroundColor: c.error,
                    color: paint.onStatus('error'),
                  }}
                >
                  Roll back
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/** A measurable pairing: what is drawn, on what, and the WCAG use it falls under. */
interface Measure {
  label: string;
  fg: (p: Paint, t: Theme) => string;
  bg: (p: Paint, t: Theme) => string;
  /** `text` needs 4.5:1, `ui` needs 3:1, `none` has no threshold (shown for comparison). */
  use: 'text' | 'ui' | 'none';
}

const MEASURES: Measure[] = [
  ...STATUSES.map(
    (s): Measure => ({
      label: `Label on ${s} fill`,
      fg: (p) => p.onStatus(s),
      bg: (_p, t) => t.colors[s],
      use: 'text',
    }),
  ),
  ...STATUSES.map(
    (s): Measure => ({
      label: `${s} as text on background`,
      fg: (p) => p.statusText(s),
      bg: (_p, t) => t.colors.background,
      use: 'text',
    }),
  ),
  {
    label: 'primary as link text on background',
    fg: (p) => p.link,
    bg: (_p, t) => t.colors.background,
    use: 'text',
  },
  {
    label: 'Input outline on background',
    fg: (p) => p.inputBorder,
    bg: (_p, t) => t.colors.background,
    use: 'ui',
  },
  {
    label: 'Focus ring on background',
    fg: (p) => p.focusRing,
    bg: (_p, t) => t.colors.background,
    use: 'ui',
  },
  {
    label: 'Hovered row against sidebar',
    fg: (p) => p.rowHover,
    bg: (_p, t) => t.colors.surface,
    use: 'none',
  },
  {
    label: 'Pressed row against sidebar',
    fg: (p) => p.rowPressed,
    bg: (_p, t) => t.colors.surface,
    use: 'none',
  },
  {
    label: 'Divider against background',
    fg: (p) => p.divider,
    bg: (_p, t) => t.colors.background,
    use: 'none',
  },
];

const chrome = {
  fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  text: '#1c2128',
  subtle: '#57606a',
  border: '#d0d7de',
  page: '#f6f8fa',
  pass: '#0f7b3f',
  fail: '#cf222e',
};

const Ratio: React.FC<{ measure: Measure; paint: Paint; theme: Theme }> = ({
  measure,
  paint,
  theme,
}) => {
  const bg = compositeOver(measure.bg(paint, theme), theme.colors.background);
  const fg = compositeOver(measure.fg(paint, theme), bg);
  const ratio = contrastRatio(fg, bg) ?? 1;
  const failed = measure.use !== 'none' && gradeContrast(ratio, measure.use) === 'fail';
  return (
    <td style={{ padding: '6px 12px', borderTop: `1px solid ${chrome.border}` }}>
      <span
        style={{
          display: 'inline-block',
          width: 14,
          height: 14,
          marginRight: 4,
          verticalAlign: -2,
          borderRadius: 3,
          border: `1px solid ${chrome.border}`,
          backgroundColor: bg,
        }}
      />
      <span
        style={{
          display: 'inline-block',
          width: 14,
          height: 14,
          marginRight: 8,
          verticalAlign: -2,
          borderRadius: 3,
          border: `1px solid ${chrome.border}`,
          backgroundColor: fg,
        }}
      />
      <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
        {ratio.toFixed(2)}:1
      </span>
      {measure.use !== 'none' && (
        <span style={{ marginLeft: 8, fontWeight: 700, color: failed ? chrome.fail : chrome.pass }}>
          {failed ? 'FAIL' : 'pass'}
        </span>
      )}
    </td>
  );
};

const Impact: React.FC<{ themeName: string }> = ({ themeName }) => {
  const theme = THEMES[themeName] ?? slateNeonTheme;
  const before = paintBefore(theme);
  const after = paintAfter(theme);
  const heading: React.CSSProperties = { fontSize: 13, fontWeight: 700, margin: '0 0 2px' };
  const sub: React.CSSProperties = { fontSize: 12, color: chrome.subtle, margin: '0 0 10px' };

  return (
    <div
      style={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        padding: 24,
        fontFamily: chrome.fontFamily,
        color: chrome.text,
        backgroundColor: chrome.page,
      }}
    >
      <h1 style={{ fontSize: 20, margin: '0 0 4px' }}>Semantic tokens: before and after</h1>
      <p style={{ fontSize: 13, color: chrome.subtle, margin: '0 0 20px' }}>
        {themeName}. Both panels use the same theme object; only the roles with no base token
        differ.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(560px, 1fr))',
          gap: 20,
        }}
      >
        <div>
          <h2 style={heading}>Before</h2>
          <p style={sub}>
            Improvised: white labels, raw status colors as text, appended alpha, white overlays,
            opacity.
          </p>
          <MockApp theme={theme} paint={before} />
        </div>
        <div>
          <h2 style={heading}>After</h2>
          <p style={sub}>The theme's semantic tokens.</p>
          <MockApp theme={theme} paint={after} />
        </div>
      </div>

      <h2 style={{ ...heading, marginTop: 28, marginBottom: 8 }}>Measured contrast</h2>
      <table
        style={{
          borderCollapse: 'collapse',
          fontSize: 13,
          backgroundColor: '#ffffff',
          border: `1px solid ${chrome.border}`,
        }}
      >
        <thead>
          <tr style={{ textAlign: 'left', color: chrome.subtle }}>
            <th style={{ padding: '6px 12px', fontWeight: 600 }}>Role</th>
            <th style={{ padding: '6px 12px', fontWeight: 600 }}>Needs</th>
            <th style={{ padding: '6px 12px', fontWeight: 600 }}>Before</th>
            <th style={{ padding: '6px 12px', fontWeight: 600 }}>After</th>
          </tr>
        </thead>
        <tbody>
          {MEASURES.map((m) => (
            <tr key={m.label}>
              <td style={{ padding: '6px 12px', borderTop: `1px solid ${chrome.border}` }}>
                {m.label}
              </td>
              <td
                style={{
                  padding: '6px 12px',
                  borderTop: `1px solid ${chrome.border}`,
                  color: chrome.subtle,
                }}
              >
                {m.use === 'text' ? '4.5:1' : m.use === 'ui' ? '3:1' : 'visible'}
              </td>
              <Ratio measure={m} paint={before} theme={theme} />
              <Ratio measure={m} paint={after} theme={theme} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const meta: Meta<typeof Impact> = {
  title: 'Themes/Semantic Tokens Impact',
  component: Impact,
  // Shared with the Theme Pairs story, not stories themselves.
  excludeStories: ['MockApp', 'paintAfter'],
  parameters: {
    layout: 'fullscreen',
    // The Before panel fails contrast on purpose; the table reports it.
    a11y: { disable: true },
  },
  argTypes: {
    themeName: { control: 'select', options: Object.keys(THEMES) },
  },
};

export default meta;
type Story = StoryObj<typeof Impact>;

/** The only light theme, where the improvised values break most visibly. */
export const IceTangerine: Story = { args: { themeName: 'Ice Tangerine' } };

/** The default dark theme the improvised values were tuned against. */
export const SlateNeon: Story = { args: { themeName: 'Slate Neon' } };

export const IceTangerineDark: Story = { args: { themeName: 'Ice Tangerine Dark' } };

export const Regal: Story = { args: { themeName: 'Regal' } };
