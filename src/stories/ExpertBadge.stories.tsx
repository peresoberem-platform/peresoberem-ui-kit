import type { Meta, StoryObj } from '@storybook/react-vite';

import { ExpertBadge } from '../index';

const meta = {
  title: 'User/ExpertBadge',
  component: ExpertBadge,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'expert'] },
  },
} satisfies Meta<typeof ExpertBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'default',
  },
};

export const BothVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <ExpertBadge variant="default" />
      <ExpertBadge variant="expert" />
    </div>
  ),
};
