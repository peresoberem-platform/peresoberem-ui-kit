import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

import { Select } from './Select';

const meta = {
  component: Select,
  tags: ['autodocs', 'deprecated'],
  args: {
    items: [
      { id: 'problems', label: 'Проблемы', href: '#' },
      { id: 'solutions', label: 'Решения', href: '#' },
    ],
    children: <button type="button">Категории</button>,
    onOpenChange: fn(),
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Категории' }));
    await expect(canvas.getByRole('button', { name: 'Категории' })).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('navigation', { name: 'Меню' })).toBeVisible();
    await expect(args.onOpenChange).toHaveBeenCalledWith(true);
  },
};

export const CssCheck: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Категории' }));
    const menu = canvas.getByRole('navigation', { name: 'Меню' });
    // Menu root uses --color-general-emerald-base, which resolves to #00957A.
    await expect(getComputedStyle(menu).backgroundColor).toBe('rgb(0, 149, 122)');
  },
};
