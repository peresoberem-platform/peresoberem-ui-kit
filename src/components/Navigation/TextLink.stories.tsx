import { useCallback } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';

import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { TextLink, type TextLinkSize } from '@peresoberem-platform/ui-kit';

const sizes: TextLinkSize[] = ['xs', 'sm', 'md', 'lg'];
const type: Record<TextLinkSize, { size: string; line: string; box: number }> = {
  xs: { size: '10px', line: '12px', box: 10 },
  sm: { size: '12px', line: '15px', box: 12 },
  md: { size: '15px', line: '18px', box: 15 },
  lg: { size: '18px', line: '20px', box: 18 },
};

function iconBox(link: HTMLElement) {
  return link.querySelector('span');
}

const meta = {
  component: TextLink,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'size: xs 10px, sm 12px, md 15px, lg 18px, по умолчанию md. color принимает те же имена, что ButtonLink, по умолчанию grey. fontStyle: italic или normal, по умолчанию italic. icon подменяет шеврон. iconPosition: start или end, по умолчанию start. hideIcon прячет иконку. href задаёт адрес якоря. component рисует переданный элемент и получает его пропы.',
      },
    },
  },
  args: {
    children: 'К делам',
    href: '#cases',
  },
} satisfies Meta<typeof TextLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'К делам' });
    await expect(link.tagName).toBe('A');
    await expect(link).toHaveAttribute('href', '#cases');
    await expect(link).toHaveStyle({
      fontSize: '15px',
      lineHeight: '18px',
      fontWeight: '400',
      fontStyle: 'italic',
      color: 'rgb(136, 135, 135)',
      backgroundColor: 'rgba(0, 0, 0, 0)',
      textDecorationLine: 'none',
    });
    expect(getComputedStyle(link).borderTopWidth).toBe('0px');
    expect(link.offsetHeight).toBeLessThan(30);
    const slot = iconBox(link);
    expect(slot).toBeTruthy();
    expect(Math.round(slot!.getBoundingClientRect().width)).toBe(15);
    expect(Math.round(slot!.getBoundingClientRect().height)).toBe(15);
    expect(slot!.getBoundingClientRect().left).toBeLessThan(link.getBoundingClientRect().left + 16);
    expect(getComputedStyle(link).columnGap || getComputedStyle(link).gap).toBe('5px');
    expect(link.querySelector('path')?.getAttribute('d')).toBe('M7.5 15L19.5 24V6L7.5 15Z');
    await userEvent.hover(link);
    await expect(link).toHaveStyle({ textDecorationLine: 'none' });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
        <TextLink key={size} href={`#${size}`} size={size}>
          {size}
        </TextLink>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const link = canvas.getByRole('link', { name: size });
      await expect(link).toHaveStyle({ fontSize: type[size].size, lineHeight: type[size].line });
      const slot = iconBox(link);
      expect(Math.round(slot!.getBoundingClientRect().width)).toBe(type[size].box);
      expect(Math.round(slot!.getBoundingClientRect().height)).toBe(type[size].box);
    }
  },
};

export const FontStyle: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <TextLink href="#italic">курсив</TextLink>
      <TextLink href="#normal" fontStyle="normal">
        прямой
      </TextLink>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'курсив' })).toHaveStyle({ fontStyle: 'italic' });
    await expect(canvas.getByRole('link', { name: 'прямой' })).toHaveStyle({ fontStyle: 'normal' });
  },
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <TextLink href="#grey">grey</TextLink>
      <TextLink href="#blue" color="blue">
        blue
      </TextLink>
      <TextLink href="#black" color="black">
        black
      </TextLink>
      <TextLink href="#emerald" color="emerald">
        emerald
      </TextLink>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'grey' })).toHaveStyle({ color: 'rgb(136, 135, 135)' });
    await expect(canvas.getByRole('link', { name: 'blue' })).toHaveStyle({ color: 'rgb(34, 170, 224)' });
    await expect(canvas.getByRole('link', { name: 'black' })).toHaveStyle({ color: 'rgb(16, 24, 32)' });
    await expect(canvas.getByRole('link', { name: 'emerald' })).toHaveStyle({ color: 'rgb(0, 149, 122)' });
  },
};

export const IconPosition: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <TextLink href="#start">назад</TextLink>
      <TextLink href="#end" iconPosition="end">
        дальше
      </TextLink>
    </div>
  ),
  play: async ({ canvas }) => {
    const start = canvas.getByRole('link', { name: 'назад' });
    const startSlot = iconBox(start)!;
    expect(startSlot.getBoundingClientRect().left).toBeLessThan(start.getBoundingClientRect().left + 16);

    const end = canvas.getByRole('link', { name: 'дальше' });
    const endSlot = iconBox(end)!;
    expect(endSlot.getBoundingClientRect().right).toBeGreaterThan(end.getBoundingClientRect().right - 16);
    expect(endSlot.getBoundingClientRect().left).toBeGreaterThan(end.getBoundingClientRect().left + 16);
    expect(start.querySelector('path')?.getAttribute('d')).toBe('M7.5 15L19.5 24V6L7.5 15Z');
    expect(end.querySelector('path')?.getAttribute('d')).toBe('M22.5 15L10.5 6V24L22.5 15Z');
  },
};

export const CustomIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <TextLink href="#custom-start" icon={<SettingIcon />}>
        настройки
      </TextLink>
      <TextLink href="#custom-end" icon={<SettingIcon />} iconPosition="end">
        ещё
      </TextLink>
    </div>
  ),
  play: async ({ canvas }) => {
    const start = canvas.getByRole('link', { name: 'настройки' });
    expect(start.querySelectorAll('svg')).toHaveLength(1);
    expect(start.querySelector('path')?.getAttribute('d')).not.toBe('M7.5 15L19.5 24V6L7.5 15Z');
    expect(iconBox(start)!.getBoundingClientRect().left).toBeLessThan(start.getBoundingClientRect().left + 16);

    const end = canvas.getByRole('link', { name: 'ещё' });
    expect(end.querySelectorAll('svg')).toHaveLength(1);
    expect(iconBox(end)!.getBoundingClientRect().left).toBeGreaterThan(end.getBoundingClientRect().left + 16);
  },
};

export const HideIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <TextLink href="#hide" hideIcon>
        только текст
      </TextLink>
      <TextLink href="#hide-custom" hideIcon icon={<SettingIcon />}>
        без иконки
      </TextLink>
    </div>
  ),
  play: async ({ canvas }) => {
    const label = canvas.getByRole('link', { name: 'только текст' });
    expect(label.querySelector('svg')).toBeNull();
    expect(label.querySelector('span')).toBeNull();
    await expect(label).toHaveTextContent('только текст');

    const custom = canvas.getByRole('link', { name: 'без иконки' });
    expect(custom.querySelector('svg')).toBeNull();
    expect(custom.querySelector('span')).toBeNull();
  },
};

export const Component: Story = {
  render: function RouteExample() {
    const RouteAnchor = useCallback(
      ({ to, ...rest }: { to: string } & ComponentPropsWithoutRef<'a'>) => (
        <a href={to} data-route={to} {...rest} />
      ),
      [],
    );

    return (
      <TextLink component={RouteAnchor} to="/about">
        Маршрут
      </TextLink>
    );
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Маршрут' });
    await expect(link).toHaveAttribute('data-route', '/about');
  },
};
