import type { Meta, StoryObj } from '@storybook/react-vite';

import { ChevronCircleButton, type ChevronCircleDirection } from '../components';

const DIRECTIONS: ChevronCircleDirection[] = ['up', 'right', 'down', 'left'];

const meta = {
  title: 'IconButtons/ChevronCircleButton',
  component: ChevronCircleButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    direction: { control: 'radio', options: DIRECTIONS },
    tone: { control: 'radio', options: ['emerald', 'white'] },
  },
} satisfies Meta<typeof ChevronCircleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { direction: 'up', tone: 'emerald' },
};

/** Оба прочтения во всех четырёх направлениях. */
export const AllStates: Story = {
  args: { direction: 'up' },
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      <div style={{ display: 'flex', gap: 20 }}>
        {DIRECTIONS.map((direction) => (
          <ChevronCircleButton key={direction} direction={direction} tone="emerald" />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 20, background: '#e6e6e6', padding: 20 }}>
        {DIRECTIONS.map((direction) => (
          <ChevronCircleButton key={direction} direction={direction} tone="white" />
        ))}
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  args: { direction: 'left', tone: 'emerald', disabled: true },
};
