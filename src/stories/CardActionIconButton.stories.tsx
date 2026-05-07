import type { Meta, StoryObj } from '@storybook/react-vite';

import { CardActionIconButton, type CardActionIconType } from '../components/CardActionIconButton';

const iconTypes: CardActionIconType[] = ['favorite', 'like', 'dislike', 'doubleLike', 'comments', 'edit'];
const states = ['base', 'hover', 'touched'] as const;

const meta = {
  title: 'Components/CardActionIconButton',
  component: CardActionIconButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: iconTypes },
    state: { control: 'select', options: states },
  },
} satisfies Meta<typeof CardActionIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    type: 'favorite',
    state: 'base',
  },
};

export const AllIcons: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 12 }}>
      {iconTypes.flatMap((type) =>
        states.map((state) => <CardActionIconButton key={`${type}-${state}`} type={type} state={state} />),
      )}
    </div>
  ),
};
