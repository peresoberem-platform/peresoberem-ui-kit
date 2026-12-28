import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { PrincepsButton, type PrincepsButtonVariant } from '../../index';

const variants: PrincepsButtonVariant[] = ['main', 'attribute', 'solution'];

const meta = {
  component: PrincepsButton,
  tags: ['autodocs', 'deprecated'],
  parameters: {
    docs: {
      description: {
        component:
          'Для новых интерфейсов используйте Button. variant: main, attribute или solution, по умолчанию main. halfSize сужает коробку. radius: small, base, large или circle; без пропа угол берётся из ширины окна. disabled снимает заливку, рисует серую обводку 1.5px и не активирует кнопку. children — подпись, Medium, прописными, в одну строку. size, fixedSize и fullWidth нет: коробку задаёт ширина окна.',
      },
    },
  },
  args: {
    children: 'Опубликовать',
    variant: 'main',
    halfSize: false,
  },
} satisfies Meta<typeof PrincepsButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {variants.map((variant) => (
        <PrincepsButton key={variant} variant={variant}>
          {variant}
        </PrincepsButton>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(getComputedStyle(canvas.getByRole('button', { name: 'main' })).textTransform).toBe('uppercase');
  },
};

function expectBox(
  button: HTMLElement,
  width: number,
  height: number,
  padding: string,
  radius: string,
  fontSize: string,
) {
  const style = getComputedStyle(button);
  expect(button.offsetWidth).toBe(width);
  expect(button.offsetHeight).toBe(height);
  expect(style.paddingLeft).toBe(padding);
  expect(style.paddingRight).toBe(padding);
  expect(style.borderRadius).toBe(radius);
  expect(style.fontSize).toBe(fontSize);
  expect(style.fontWeight).toBe('500');
  expect(style.textTransform).toBe('uppercase');
}

async function checkBox(
  button: HTMLElement,
  viewportWidth: number,
  width: number,
  height: number,
  padding: string,
  radius: string,
  fontSize: string,
) {
  expect(getComputedStyle(button).textTransform).toBe('uppercase');
  if (!import.meta.env.VITEST) return;
  const { page } = await import('vitest/browser');
  await page.viewport(viewportWidth, 800);
  expectBox(button, width, height, padding, radius, fontSize);
}

export const Default: Story = {
  args: { children: 'опубликовать' },
  play: async ({ canvas }) => {
    await checkBox(canvas.getByRole('button', { name: 'опубликовать' }), 1280, 340, 40, '20px', '10px', '24px');
  },
};

export const HalfSize: Story = {
  args: { halfSize: true, children: 'прислать' },
  play: async ({ canvas }) => {
    await checkBox(canvas.getByRole('button', { name: 'прислать' }), 1280, 260, 40, '20px', '10px', '24px');
  },
};

export const Mobile: Story = {
  args: { children: 'опубликовать' },
  play: async ({ canvas }) => {
    await checkBox(canvas.getByRole('button', { name: 'опубликовать' }), 390, 180, 25, '10px', '5px', '12px');
  },
};

export const MobileHalf: Story = {
  args: { halfSize: true, children: 'прислать' },
  play: async ({ canvas }) => {
    await checkBox(canvas.getByRole('button', { name: 'прислать' }), 390, 135, 30, '10px', '5px', '12px');
    if (!import.meta.env.VITEST) return;
    const { page } = await import('vitest/browser');
    await page.viewport(1280, 720);
  },
};

export const Radius: Story = {
  args: { radius: 'large', children: 'опубликовать' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'опубликовать' });
    await expect(button).toHaveStyle({ borderRadius: '20px' });
    if (!import.meta.env.VITEST) return;
    const { page } = await import('vitest/browser');
    await page.viewport(390, 800);
    expectBox(button, 180, 25, '10px', '20px', '12px');
    await page.viewport(1280, 720);
  },
};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Опубликовать' });
    await expect(button).toBeDisabled();
    expect(getComputedStyle(button).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  },
};
