import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import { MockApp, paintAfter } from './SemanticTokensImpact.stories';
import { themePairs } from './themePairs';
import type { ThemePair } from './themePairs';

/**
 * The light and dark counterparts of a theme, side by side on the same mock
 * screen. An app following the operating system's appearance picks
 * `themePairs.<name>[appearance]`.
 */

const PAIRS: Record<string, ThemePair> = {
  'Ice Tangerine': themePairs.iceTangerine,
  Terminal: themePairs.terminal,
  Enterprise: themePairs.enterprise,
  'Human-Centric': themePairs.humanCentric,
};

const chrome = {
  fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  text: '#1c2128',
  subtle: '#57606a',
  page: '#f6f8fa',
};

const Pair: React.FC<{ pairName: string }> = ({ pairName }) => {
  const pair = PAIRS[pairName] ?? themePairs.iceTangerine;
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
      <h1 style={{ fontSize: 20, margin: '0 0 4px' }}>{pairName}: light and dark</h1>
      <p style={{ fontSize: 13, color: chrome.subtle, margin: '0 0 20px' }}>
        Two complete themes that share typography and layout.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(560px, 1fr))',
          gap: 20,
        }}
      >
        {(['light', 'dark'] as const).map((appearance) => (
          <div key={appearance}>
            <h2 style={{ fontSize: 13, fontWeight: 700, margin: '0 0 10px' }}>
              appearance: {pair[appearance].appearance}
            </h2>
            <MockApp theme={pair[appearance]} paint={paintAfter(pair[appearance])} />
          </div>
        ))}
      </div>
    </div>
  );
};

const meta: Meta<typeof Pair> = {
  title: 'Themes/Theme Pairs',
  component: Pair,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    pairName: { control: 'select', options: Object.keys(PAIRS) },
  },
};

export default meta;
type Story = StoryObj<typeof Pair>;

export const IceTangerine: Story = { args: { pairName: 'Ice Tangerine' } };
export const Terminal: Story = { args: { pairName: 'Terminal' } };
export const Enterprise: Story = { args: { pairName: 'Enterprise' } };
export const HumanCentric: Story = { args: { pairName: 'Human-Centric' } };
