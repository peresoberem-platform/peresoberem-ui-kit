import type { Meta, StoryObj } from '@storybook/react-vite';

import { TopButton } from '../components';

const meta = {
  title: 'Buttons/TopButton',
  component: TopButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['white', 'yellow'] },
  },
  args: {
    variant: 'white',
    children: 'Создай проблему',
  },
} satisfies Meta<typeof TopButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const White: Story = {
  args: {
    variant: 'white',
    children: 'Создай проблему',
  },
};

export const Yellow: Story = {
  args: {
    variant: 'yellow',
    children: 'Войти',
  },
};

export const Pair: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 5, padding: 16, background: 'var(--color-expert-element)' }}>
      <TopButton variant="white">Создай проблему</TopButton>
      <TopButton variant="yellow">Войти</TopButton>
      <TopButton variant="emerald">Регистрация</TopButton>
    </div>
  ),
};
