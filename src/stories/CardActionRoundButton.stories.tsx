import type { Meta, StoryObj } from '@storybook/react-vite';

import { CardActionRoundButton, type CardActionRoundButtonIcon } from '../components';

const icons: CardActionRoundButtonIcon[] = [
  'createLine',
  'createStroke',
  'menuLine',
  'menuStroke',
  'rollUpLine',
  'rollUpStroke',
  'rollDownLine',
  'rollDownStroke',
];

const meta = {
  title: 'IconButtons/CardActionRoundButton',
  component: CardActionRoundButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'select', options: icons },
    variant: { control: 'select', options: ['white', 'emerald', 'gray'] },
    touched: { control: 'boolean' },
  },
} satisfies Meta<typeof CardActionRoundButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'createLine',
    variant: 'white',
    touched: false,
  },
};

export const FigmaSet: Story = {
  args: {
    icon: 'createLine',
    variant: 'white',
    touched: false,
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, max-content)', gap: 12 }}>
      <CardActionRoundButton icon="createLine" variant="white" />
      <CardActionRoundButton icon="createLine" variant="white" touched />
      <CardActionRoundButton icon="createStroke" variant="emerald" />
      <CardActionRoundButton icon="createLine" variant="emerald" touched />
      <CardActionRoundButton icon="createLine" variant="gray" />

      <CardActionRoundButton icon="createStroke" variant="white" />
      <CardActionRoundButton icon="createStroke" variant="white" touched />
      <CardActionRoundButton icon="createStroke" variant="emerald" />
      <CardActionRoundButton icon="createStroke" variant="emerald" touched />
      <CardActionRoundButton icon="createStroke" variant="gray" />

      <CardActionRoundButton icon="menuStroke" variant="gray" />
      <CardActionRoundButton icon="menuLine" variant="emerald" touched />
      <CardActionRoundButton icon="menuLine" variant="emerald" />
      <CardActionRoundButton icon="rollUpLine" variant="emerald" touched />
      <CardActionRoundButton icon="rollUpStroke" variant="emerald" />

      <CardActionRoundButton icon="rollUpLine" variant="emerald" touched />
      <CardActionRoundButton icon="menuLine" variant="emerald" />
      <CardActionRoundButton icon="menuLine" variant="emerald" touched />
      <CardActionRoundButton icon="rollDownLine" variant="emerald" touched />
      <CardActionRoundButton icon="rollUpLine" variant="gray" />
    </div>
  ),
};
