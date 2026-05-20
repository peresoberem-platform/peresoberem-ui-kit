import type { Meta, StoryObj } from '@storybook/react-vite';

import { QueIcon } from '../components/QueIcon';

const meta = {
  title: 'Components/QueIcon',
  component: QueIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['line', 'stroke'] },
    state: { control: 'inline-radio', options: ['base', 'disactive'] },
  },
} satisfies Meta<typeof QueIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    type: 'line',
    state: 'base',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <QueIcon type="line" state="base" />
      <QueIcon type="stroke" state="base" />
      <QueIcon type="line" state="disactive" />
      <QueIcon type="stroke" state="disactive" />
    </div>
  ),
};
