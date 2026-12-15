import type { Meta, StoryObj } from '@storybook/react-vite';

import { ScrollTopButton } from '../index';

const meta = {
  title: 'Buttons/ScrollTopButton',
  component: ScrollTopButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    variant: { control: 'radio', options: ['white', 'yellow'] },
  },
  args: {
    variant: 'white',
    children: 'Создай проблему',
  },
} satisfies Meta<typeof ScrollTopButton>;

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
    <div style={{ display: 'flex', gap: 5, padding: 16, background: 'var(--color-general-emerald)' }}>
      <ScrollTopButton variant="white">Создай проблему</ScrollTopButton>
      <ScrollTopButton variant="yellow">Войти</ScrollTopButton>
      <ScrollTopButton variant="emerald">Регистрация</ScrollTopButton>
    </div>
  ),
};
