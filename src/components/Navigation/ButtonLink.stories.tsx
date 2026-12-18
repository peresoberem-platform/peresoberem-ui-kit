import type { ComponentPropsWithoutRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';

import { iconColors } from '../../icons/color';
import SettingIcon from '../../icons/Setting';
import { ButtonLink, type ButtonSize } from '../../index';

const sizes: ButtonSize[] = ['lg', 'md', 'sm', 'xs'];
const heights: Record<ButtonSize, string> = { lg: '40px', md: '30px', sm: '25px', xs: '20px' };
const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

function RouteAnchor({ to, ...rest }: { to: string } & ComponentPropsWithoutRef<'a'>) {
  return <a href={to} data-route={to} {...rest} />;
}

const meta = {
  component: ButtonLink,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg 40px и 18px, md 30px и 15px, sm 25px и 15px, xs 20px и 15px, по умолчанию md. variant, color, stroke, icon, secondaryColor, fixedSize и fullWidth совпадают с Button. Угол всегда 10px, пропа формы нет. disabled и disabledVariant: filled, outline или muted, по умолчанию равен variant. Отключённая ссылка остаётся в порядке табуляции и не переходит. href задаёт адрес якоря. component рисует переданный элемент и получает его пропы; собственного пропа to у пакета нет.',
      },
    },
  },
  args: {
    children: 'Ссылка',
    href: '#button',
    variant: 'filled',
    color: 'main',
    size: 'md',
    disabled: false,
    fullWidth: false,
    fixedSize: false,
    stroke: false,
  },
} satisfies Meta<typeof ButtonLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Ссылка' });
    await expect(link.tagName).toBe('A');
    await expect(link).toHaveAttribute('href', '#button');
    await expect(link).toHaveStyle({
      height: '30px',
      backgroundColor: 'rgb(252, 215, 87)',
      borderRadius: '10px',
      textDecorationLine: 'none',
    });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <ButtonLink href="#filled">filled</ButtonLink>
      <ButtonLink href="#outline" variant="outline" color="subjects">
        outline
      </ButtonLink>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <ButtonLink key={size} href={`#${size}`} size={size} icon={<SettingIcon />}>
          {size}
        </ButtonLink>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const iconBox: Record<ButtonSize, number> = { lg: 40, md: 20, sm: 20, xs: 20 };
    for (const size of sizes) {
      const link = canvas.getByRole('link', { name: size });
      await expect(link).toHaveStyle({ height: heights[size] });
      const slot = link.querySelector('span');
      expect(slot?.getBoundingClientRect().width).toBe(iconBox[size]);
    }
  },
};

export const SecondaryColor: Story = {
  render: () => (
    <div style={row}>
      {iconColors.map((secondaryColor) => (
        <ButtonLink key={secondaryColor} href={`#${secondaryColor}`} color="black" secondaryColor={secondaryColor}>
          {secondaryColor}
        </ButtonLink>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={row}>
      {iconColors.map((color) => (
        <ButtonLink key={color} href={`#${color}`} color={color}>
          {color}
        </ButtonLink>
      ))}
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <ButtonLink href="#icon" size="lg" icon={<SettingIcon />}>
      С иконкой
    </ButtonLink>
  ),
  play: async ({ canvas }) => {
    const slot = canvas.getByRole('link', { name: 'С иконкой' }).querySelector('span');
    expect(slot?.getBoundingClientRect().width).toBe(40);
  },
};

export const FixedSize: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <ButtonLink key={size} href={`#fixed-${size}`} size={size} fixedSize>
          {size}
        </ButtonLink>
      ))}
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <ButtonLink href="#wide" fullWidth fixedSize>
        На всю ширину
      </ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('link', { name: 'На всю ширину' }).offsetWidth).toBe(320);
  },
};

export const Component: Story = {
  render: () => (
    <ButtonLink component={RouteAnchor} to="/about">
      Маршрут
    </ButtonLink>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Маршрут' });
    await expect(link).toHaveAttribute('data-route', '/about');
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <ButtonLink href="#sink" disabled>
        Заливка
      </ButtonLink>
      <ButtonLink href="#outline" variant="outline" color="subjects" disabled>
        Контур
      </ButtonLink>
      <ButtonLink href="#muted" color="subjects" disabled disabledVariant="muted">
        Приглушённая
      </ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('link', { name: 'Заливка' });
    await expect(filled).toHaveAttribute('aria-disabled', 'true');
    await expect(filled).toHaveStyle({ textDecorationLine: 'none' });
    await expect(filled.tabIndex).not.toBe(-1);
    await expect(filled).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
    await userEvent.click(filled);
    await expect(window.location.hash).not.toBe('#sink');

    await expect(canvas.getByRole('link', { name: 'Контур' })).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
    });
    await expect(canvas.getByRole('link', { name: 'Приглушённая' })).toHaveStyle({
      backgroundColor: 'rgb(195, 247, 228)',
      color: 'rgb(16, 24, 32)',
    });
  },
};
