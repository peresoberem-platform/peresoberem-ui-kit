import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import {
  ArrowBackCircleButton,
  type ArrowBackCircleTone,
  type ArrowBackCircleVariant,
} from '../components/ArrowBackCircleButton';

const tones: ArrowBackCircleTone[] = ['emerald', 'yellow'];
const variants: ArrowBackCircleVariant[] = ['full', 'stroke'];

const meta = {
  title: 'Components/ArrowBackCircleButton',
  component: ArrowBackCircleButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    tone: { control: 'select', options: tones },
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof ArrowBackCircleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    tone: 'emerald',
    variant: 'full',
  },
};

export const AllCombinations: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {variants.map((v) => (
        <div key={v} style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ width: 64, fontSize: 12, color: '#666' }}>{v}</span>
          {tones.map((t) => (
            <ArrowBackCircleButton key={`${v}-${t}`} variant={v} tone={t} onClick={fn()} />
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Disabled: Story = {
  args: {
    tone: 'yellow',
    variant: 'stroke',
    disabled: true,
  },
};
