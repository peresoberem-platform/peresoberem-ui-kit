import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { SearchIconButton, type SearchIconButtonVariant } from '../components/SearchIconButton';

const variants: SearchIconButtonVariant[] = [
  'emerald40Filled',
  'emerald40FilledInset',
  'white40Outline',
  'white40OutlineInset',
  'grey40Filled',
];

const variantLabels: Record<SearchIconButtonVariant, string> = {
  emerald40Filled: '4747:168800',
  emerald40FilledInset: '4747:168804',
  white40Outline: '4747:168808',
  white40OutlineInset: '4747:168812',
  grey40Filled: '4747:168816',
};

const meta = {
  title: 'Components/SearchIconButton',
  component: SearchIconButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    variant: {
      control: 'select',
      options: variants,
    },
  },
} satisfies Meta<typeof SearchIconButton>;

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
        display: 'flex',
        flexWrap: 'wrap',
        gap: '24px 32px',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {variants.map((v) => (
        <div key={v} style={{ textAlign: 'center' }}>
          <SearchIconButton variant={v} onClick={fn()} />
          <div style={{ marginTop: 8, fontSize: 11, color: '#888', maxWidth: 140 }}>{variantLabels[v]}</div>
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
