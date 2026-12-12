import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  terminalTheme,
  regalTheme,
  matrixTheme,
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
  terminalLightTheme,
  enterpriseLightTheme,
  humanCentricDarkTheme,
} from './themes';
import { ThemeShowcase } from './ThemeShowcase';

const meta: Meta<typeof ThemeShowcase> = {
  title: 'Themes/ThemeShowcase',
  component: ThemeShowcase,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    theme: {
      control: false,
    },
    title: {
      control: 'text',
    },
    showValues: {
      control: 'boolean',
    },
    sections: {
      control: 'check',
      options: ['colors', 'typography', 'spacing', 'shadows', 'radii'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ThemeShowcase>;

export const Terminal: Story = {
  args: {
    theme: terminalTheme,
    title: 'Terminal Theme',
    showValues: true,
  },
};

export const TerminalLight: Story = {
  args: {
    theme: terminalLightTheme,
    title: 'Terminal Light Theme',
    showValues: true,
  },
};

export const EnterpriseLight: Story = {
  args: {
    theme: enterpriseLightTheme,
    title: 'Enterprise Light Theme',
    showValues: true,
  },
};

export const HumanCentricDark: Story = {
  args: {
    theme: humanCentricDarkTheme,
    title: 'Human-Centric Dark Theme',
    showValues: true,
  },
};

export const Regal: Story = {
  args: {
    theme: regalTheme,
    title: 'Regal Theme',
    showValues: true,
  },
};

export const Matrix: Story = {
  args: {
    theme: matrixTheme,
    title: 'Matrix Theme',
    showValues: true,
  },
};

export const Slate: Story = {
  args: {
    theme: slateTheme,
    title: 'Slate Theme',
    showValues: true,
  },
};

export const SlateGold: Story = {
  args: {
    theme: slateGoldTheme,
    title: 'Slate Gold Theme',
    showValues: true,
  },
};

export const SlateNeon: Story = {
  args: {
    theme: slateNeonTheme,
    title: 'Slate Neon Theme',
    showValues: true,
  },
};

export const SlateSage: Story = {
  args: {
    theme: slateSageTheme,
    title: 'Slate Sage Theme',
    showValues: true,
  },
};

export const SlatePeach: Story = {
  args: {
    theme: slatePeachTheme,
    title: 'Slate Peach Theme',
    showValues: true,
  },
};

export const IceTangerine: Story = {
  args: {
    theme: iceTangerineTheme,
    title: 'Ice Tangerine Theme',
    showValues: true,
  },
};

export const IceTangerineDark: Story = {
  args: {
    theme: iceTangerineDarkTheme,
    title: 'Ice Tangerine Dark Theme',
    showValues: true,
  },
};

export const Enterprise: Story = {
  args: {
    theme: enterpriseTheme,
    title: 'Enterprise Theme',
    showValues: true,
  },
};

export const NeuralPulse: Story = {
  args: {
    theme: neuralPulseTheme,
    title: 'Neural Pulse Theme',
    showValues: true,
  },
};

export const HumanCentric: Story = {
  args: {
    theme: humanCentricTheme,
    title: 'Human-Centric Theme',
    showValues: true,
  },
};

export const ColorsOnly: Story = {
  args: {
    theme: terminalTheme,
    title: 'Colors Section Only',
    showValues: true,
    sections: ['colors'],
  },
};

export const TypographyOnly: Story = {
  args: {
    theme: terminalTheme,
    title: 'Typography Section Only',
    showValues: true,
    sections: ['typography'],
  },
};

export const WithoutValues: Story = {
  args: {
    theme: terminalTheme,
    title: 'Theme Showcase (Without Values)',
    showValues: false,
  },
};
