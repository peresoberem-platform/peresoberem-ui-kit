import type { Meta, StoryObj } from '@storybook/react-vite';

import { Menu } from '../index';

const meta = {
  title: 'Select/Menu',
  component: Menu,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    variant: { control: 'radio', options: ['full', 'short'] },
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

const figmaLabels = Array.from({ length: 10 }, (_, index) => ({
  id: `item-${index}`,
  label: 'Заголовок',
  href: '#',
}));

export const Full: Story = {
  name: 'Full (5146:21952)',
  args: {
    variant: 'full',
    items: figmaLabels.slice(0, 2),
  },
};

export const Short: Story = {
  name: 'Short (5151:50974)',
  args: {
    variant: 'short',
    items: figmaLabels,
  },
};

export const BothVariants: Story = {
  args: {
    items: figmaLabels,
  },
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
      <Menu variant="full" items={figmaLabels.slice(0, 2)} />
      <Menu variant="short" items={figmaLabels} />
    </div>
  ),
};
