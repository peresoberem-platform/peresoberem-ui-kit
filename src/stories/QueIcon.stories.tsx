import type { Meta, StoryObj } from '@storybook/react-vite';

import { QueIcon } from '../components';

const meta = {
  title: 'IconButtons/QueIcon',
  component: QueIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'inline-radio', options: ['line', 'stroke'] },
    variant: { control: 'inline-radio', options: ['base', 'inactive'] },
  },
} satisfies Meta<typeof QueIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'line',
    variant: 'base',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <QueIcon icon="line" variant="base" />
      <QueIcon icon="stroke" variant="base" />
      <QueIcon icon="line" variant="inactive" />
      <QueIcon icon="stroke" variant="inactive" />
    </div>
  ),
};
