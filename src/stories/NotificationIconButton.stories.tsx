import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import {
  NotificationIconButton,
  type NotificationIconButtonVariant,
} from '../components/NotificationIconButton';

const variants: NotificationIconButtonVariant[] = [
  'emerald40Filled',
  'grey40Filled',
  'white40Outline',
  'white40OutlineInset',
  'emerald40FilledInset',
  'warning20Filled',
  'white20Glyph',
  'grey20Filled',
  'emerald20Filled',
];

const variantLabels: Record<NotificationIconButtonVariant, string> = {
  emerald40Filled: '4747:168763',
  grey40Filled: '4747:168775',
  white40Outline: '4747:168769',
  white40OutlineInset: '4747:168772',
  emerald40FilledInset: '4747:168766',
  warning20Filled: '4747:168784',
  white20Glyph: '4747:168787',
  grey20Filled: '4747:168829',
  emerald20Filled: '4747:168781',
};

const meta = {
  title: 'Components/NotificationIconButton',
  component: NotificationIconButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    variant: {
      control: 'select',
      options: variants,
    },
  },
} satisfies Meta<typeof NotificationIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'emerald40Filled',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, auto)',
        gap: '24px 32px',
        alignItems: 'center',
      }}
    >
      {variants.map((v) => (
        <div key={v} style={{ textAlign: 'center' }}>
          <NotificationIconButton variant={v} onClick={fn()} />
          <div style={{ marginTop: 8, fontSize: 11, color: '#888', maxWidth: 140 }}>
            {variantLabels[v]}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    variant: 'emerald40Filled',
    disabled: true,
  },
};
