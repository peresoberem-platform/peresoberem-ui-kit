import type { Meta, StoryObj } from '@storybook/react-vite';

import { CardActionIconButton, type CardActionIconId } from '../components';

const iconIds: CardActionIconId[] = ['favorite', 'like', 'dislike', 'doubleLike', 'comments', 'edit'];
const variants = ['base', 'hover', 'touched'] as const;

const meta = {
  title: 'IconButtons/CardActionIconButton',
  component: CardActionIconButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'select', options: iconIds },
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof CardActionIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'favorite',
    variant: 'base',
  },
};

export const AllIcons: Story = {
  args: {
    icon: 'favorite',
    variant: 'base',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 12 }}>
      {iconIds.flatMap((icon) =>
        variants.map((variant) => <CardActionIconButton key={`${icon}-${variant}`} icon={icon} variant={variant} />),
      )}
    </div>
  ),
};
