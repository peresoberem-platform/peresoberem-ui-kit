import type { Meta, StoryObj } from '@storybook/react-vite';

import { Dropdown } from '../components';

const meta = {
  title: 'Select/Dropdown',
  component: Dropdown,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['full', 'short'] },
  },
} satisfies Meta<typeof Dropdown>;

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
      <Dropdown variant="full" items={figmaLabels.slice(0, 2)} />
      <Dropdown variant="short" items={figmaLabels} />
    </div>
  ),
};
