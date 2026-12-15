import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { Button, type ButtonSize, type ButtonVariant } from '../index';

const sizes: ButtonSize[] = ['lg', 'md', 'sm', 'xs'];
const variants: ButtonVariant[] = ['main', 'light', 'white', 'black', 'grey'];
const heights: Record<ButtonSize, string> = { lg: '40px', md: '30px', sm: '30px', xs: '25px' };

const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

const meta = {
  title: 'Inputs/Button',
  component: Button,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg, md, sm, xs, по умолчанию md. variant: main, light, white, black, grey. Тона yellow нет. fixedSize задаёт ширину 160px у lg и 120px у остальных. fullWidth растягивает кнопку на родителя. disabled убирает заливку и рисует серый контур. Иконку Button не принимает.',
      },
    },
  },
  args: {
    children: 'Кнопка',
    variant: 'main',
    size: 'md',
    disabled: false,
    fullWidth: false,
    fixedSize: false,
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Кнопка' });
    await expect(button).toHaveStyle({ height: '30px', backgroundColor: 'rgb(252, 215, 87)' });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} variant={variant} size="md">
          {variant}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(getComputedStyle(canvas.getByRole('button', { name: 'main' })).backgroundColor).toBe(
      'rgb(252, 215, 87)',
    );
    expect(getComputedStyle(canvas.getByRole('button', { name: 'black' })).color).toBe(
      'rgb(255, 255, 255)',
    );
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <Button key={size} size={size}>
          {size}
        </Button>
      ))}
      <Button size="md">Я</Button>
      <Button size="md">Очень длинная подпись кнопки</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      await expect(canvas.getByRole('button', { name: size })).toHaveStyle({ height: heights[size] });
    }
    const short = canvas.getByRole('button', { name: 'Я' });
    expect(short.offsetWidth).toBeGreaterThanOrEqual(64);
    expect(getComputedStyle(canvas.getByRole('button', { name: 'Очень длинная подпись кнопки' })).whiteSpace).toBe(
      'nowrap',
    );
  },
};

export const FixedSize: Story = {
  render: () => (
    <div style={row}>
      <Button size="lg" fixedSize>
        Большая
      </Button>
      {(['md', 'sm', 'xs'] as const).map((size) => (
        <Button key={size} size={size} fixedSize>
          {size}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('button', { name: 'Большая' }).offsetWidth).toBe(160);
    expect(canvas.getByRole('button', { name: 'md' }).offsetWidth).toBe(120);
  },
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320, display: 'grid', gap: 8 }}>
      <Button fullWidth>На всю ширину</Button>
      <Button fullWidth fixedSize>
        Оба флага
      </Button>
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('button', { name: 'На всю ширину' }).offsetWidth).toBe(320);
    expect(canvas.getByRole('button', { name: 'Оба флага' }).offsetWidth).toBe(320);
  },
};

export const ClassName: Story = {
  args: {
    className: 'mt-[8px] h-[48px]',
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Кнопка' });
    const style = getComputedStyle(button);
    expect(style.marginTop).toBe('8px');
    expect(style.height).toBe('48px');
    expect(style.backgroundColor).toBe('rgb(252, 215, 87)');
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      {variants.map((variant) => (
        <Button key={variant} variant={variant} disabled>
          {variant}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'main' });
    await expect(button).toBeDisabled();
    expect(getComputedStyle(button).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(button).borderColor).toBe('rgb(136, 135, 135)');
  },
};
