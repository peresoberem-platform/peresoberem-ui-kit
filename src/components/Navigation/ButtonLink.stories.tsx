import { useCallback } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';

import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus';
import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { ButtonLink, type ButtonSize } from '@peresoberem-platform/ui-kit';

const iconColors = [
  'subjects', 'after', 'reasons', 'departments', 'rules',
  'ally', 'opposite', 'solution', 'costs', 'stages',
  'result', 'main', 'yellow', 'black', 'white',
  'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
  'grey',
] as const;

const sizes: ButtonSize[] = ['xl', 'lg', 'md', 'sm', 'xs'];
const heights: Record<ButtonSize, string> = { xl: '40px', lg: '30px', md: '30px', sm: '25px', xs: '20px' };
const textSizes: Record<ButtonSize, string> = { xl: '18px', lg: '18px', md: '15px', sm: '15px', xs: '15px' };

const meta = {
  component: ButtonLink,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'iconStroke добавляет вокруг иконки круглую рамку её цвета. stroke задаёт внешнюю рамку компонента. width принимает число в пикселях, auto (по содержимому, по умолчанию), full (по ширине родителя) или square (по высоте, без боковых отступов). Пример: width={52}, width="auto", width="square" или width="full". Для миграции fixedSize передайте 180 для xl или 120 для остальных размеров. Скругление задаёт radius. size: xl 40px и 18px, lg 30px и 18px, md 30px и 15px, sm 25px и 15px, xs 20px и 15px, по умолчанию md. lg совпадает с md во всём, кроме текста. variant, color, radius, stroke, icon, iconPosition, weight, uppercase и secondaryColor совпадают с Button. radius: small, base, large или circle; без пропа угол 10px. iconPosition: start или end, по умолчанию start. weight: light, normal, medium или large, по умолчанию normal. uppercase по умолчанию false. disabled и disabledVariant: filled, outline или muted, по умолчанию равен variant. Отключённая ссылка остаётся в порядке табуляции и не переходит. href задаёт адрес якоря. component рисует переданный элемент и получает его пропы; собственного пропа to у пакета нет.',
      },
    },
  },
  args: {
    children: 'Ссылка',
    href: '#button',
    variant: 'filled',
    color: 'main',
    size: 'md',
    width: 'auto',
    disabled: false,
    stroke: false,
  },
} satisfies Meta<typeof ButtonLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IconStroke: Story = {
  args: {
    icon: <PlusIcon />,
    iconStroke: true,
    iconPosition: 'end',
    secondaryColor: 'black',
    color: 'yellow',
    radius: 'small',
  },
  play: async ({ canvas, args }) => {
    const host = canvas.getByRole('link', { name: String(args.children) });
    await expect(host).not.toHaveAttribute('aria-disabled', 'true');
    await expect(host).toHaveStyle({ backgroundColor: 'rgb(252, 215, 87)' });
    await expect(host).not.toHaveAttribute('iconstroke');
    const slot = host.firstElementChild!;
    const style = getComputedStyle(slot);
    const ink = getComputedStyle(slot.querySelector('svg')!).color;
    await expect(ink).toBe('rgb(16, 24, 32)');
    await expect(style.boxShadow).toContain(ink);
    await expect(style.boxShadow).toContain('0px 0px 0px 1.5px');
    await expect(style.boxShadow).toContain('inset');
    await expect(style.borderTopLeftRadius).not.toBe(getComputedStyle(host).borderTopLeftRadius);
  },
};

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
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <ButtonLink href="#filled">filled</ButtonLink>
      <ButtonLink href="#outline" variant="outline" color="subjects">
        outline
      </ButtonLink>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <ButtonLink key={size} href={`#${size}`} size={size} icon={<SettingIcon />}>
          {size}
        </ButtonLink>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const iconBox: Record<ButtonSize, number> = { xl: 40, lg: 20, md: 20, sm: 20, xs: 20 };
    for (const size of sizes) {
      const link = canvas.getByRole('link', { name: size });
      await expect(link).toHaveStyle({ height: heights[size], fontSize: textSizes[size] });
      const slot = link.querySelector('span');
      expect(slot?.getBoundingClientRect().width).toBe(iconBox[size]);
      if (size === 'lg' || size === 'md') {
        expect(Math.round(slot!.getBoundingClientRect().left - link.getBoundingClientRect().left)).toBe(5);
      }
    }
  },
};

export const SecondaryColor: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {([
        'subjects', 'after', 'reasons', 'departments', 'rules',
        'ally', 'opposite', 'solution', 'costs', 'stages',
        'result', 'main', 'yellow', 'black', 'white',
        'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
        'grey',
      ] as const).map((secondaryColor) => (
        <ButtonLink key={secondaryColor} href={`#${secondaryColor}`} color="black" secondaryColor={secondaryColor}>
          {secondaryColor}
        </ButtonLink>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {([
        'subjects', 'after', 'reasons', 'departments', 'rules',
        'ally', 'opposite', 'solution', 'costs', 'stages',
        'result', 'main', 'yellow', 'black', 'white',
        'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
        'grey',
      ] as const).map((color) => (
        <ButtonLink key={color} href={`#${color}`} color={color}>
          {color}
        </ButtonLink>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const color of iconColors) {
      expect(canvas.getByRole('link', { name: color })).toBeTruthy();
    }
    await expect(canvas.getByRole('link', { name: 'yellowLight' })).toHaveStyle({
      backgroundColor: 'rgb(255, 242, 203)',
      color: 'rgb(16, 24, 32)',
    });
  },
};

export const WithIcon: Story = {
  render: () => (
    <ButtonLink href="#icon" size="xl" icon={<SettingIcon />}>
      С иконкой
    </ButtonLink>
  ),
  play: async ({ canvas }) => {
    const slot = canvas.getByRole('link', { name: 'С иконкой' }).querySelector('span');
    expect(slot?.getBoundingClientRect().width).toBe(40);
  },
};

export const IconPosition: Story = {
  render: () => (
    <ButtonLink href="#end" icon={<SettingIcon />} iconPosition="end">
      Справа
    </ButtonLink>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Справа' });
    const slot = link.querySelector('span')!;
    expect(slot.getBoundingClientRect().left).toBeGreaterThan(link.getBoundingClientRect().left + link.offsetWidth / 2);
    expect(slot.getBoundingClientRect().width).toBe(20);
    expect(Math.round(link.getBoundingClientRect().right - slot.getBoundingClientRect().right)).toBe(5);
  },
};

export const Weight: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <ButtonLink href="#light" weight="light">
        light
      </ButtonLink>
      <ButtonLink href="#large" weight="large">
        large
      </ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'light' })).toHaveStyle({ fontWeight: '300' });
    await expect(canvas.getByRole('link', { name: 'large' })).toHaveStyle({ fontWeight: '700' });
  },
};

export const Uppercase: Story = {
  render: () => (
    <ButtonLink href="#upper" uppercase>
      Как есть
    </ButtonLink>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Как есть' })).toHaveStyle({ textTransform: 'uppercase' });
  },
};

export const FixedSize: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <ButtonLink key={size} href={`#fixed-${size}`} size={size} width={size === 'xl' ? 180 : 120}>
          {size}
        </ButtonLink>
      ))}
    </div>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <ButtonLink href="#wide" width="full">
        На всю ширину
      </ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('link', { name: 'На всю ширину' }).offsetWidth).toBe(320);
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
      <ButtonLink component={RouteAnchor} to="/about">
        Маршрут
      </ButtonLink>
    );
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Маршрут' });
    await expect(link).toHaveAttribute('data-route', '/about');
  },
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <ButtonLink href="#default">стандарт</ButtonLink>
      <ButtonLink href="#small" radius="small">
        small
      </ButtonLink>
      <ButtonLink href="#base" radius="base">
        base
      </ButtonLink>
      <ButtonLink href="#large" radius="large">
        large
      </ButtonLink>
      <ButtonLink href="#circle" radius="circle">
        circle
      </ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'стандарт' })).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByRole('link', { name: 'small' })).toHaveStyle({ borderRadius: '5px' });
    await expect(canvas.getByRole('link', { name: 'base' })).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByRole('link', { name: 'large' })).toHaveStyle({ borderRadius: '20px' });
    const circle = canvas.getByRole('link', { name: 'circle' });
    expect(parseFloat(getComputedStyle(circle).borderRadius)).toBeGreaterThanOrEqual(circle.offsetHeight / 2);
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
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

export const Square: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size, index) => (
        <ButtonLink key={size} href="#square" width="square" size={size} radius="small">
          {index + 1}
        </ButtonLink>
      ))}
      <ButtonLink href="#square">Текст</ButtonLink>
      <ButtonLink href="#square" width="auto">Текст</ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const [index, size] of sizes.entries()) {
      await expect(canvas.getByText(String(index + 1))).toHaveStyle({
        width: heights[size], height: heights[size], fontSize: textSizes[size],
        borderRadius: '5px', paddingLeft: '0px', paddingRight: '0px',
        alignItems: 'center', justifyContent: 'center',
      });
    }
    const [regular, explicitFalse] = canvas.getAllByText('Текст');
    const regularBox = regular.getBoundingClientRect();
    await expect(regularBox.width).toBeGreaterThan(regularBox.height);
    await expect(explicitFalse.getBoundingClientRect().width).toBe(regularBox.width);
  },
};

export const SquareInNarrowContainer: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, width: 100 }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <ButtonLink key={size} data-testid={size} size={size} width="square" href="#square">{size === 'xs' ? '123456' : '7'}</ButtonLink>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const root = canvas.getByTestId(size);
      const side = parseFloat(heights[size]);
      expect(root.getBoundingClientRect()).toMatchObject({ width: side, height: side });
    }
  },
};

export const WidthModes: Story = {
  render: () => (
    <div style={{ display: 'grid', width: 260 }}>
      <ButtonLink href="#width">А</ButtonLink>
      <ButtonLink href="#width" width="auto">А</ButtonLink>
      <ButtonLink href="#width" width={52}>52</ButtonLink>
      <ButtonLink href="#width" width="full">Ряд</ButtonLink>
    </div>
  ),
  play: async ({ canvas }) => {
    const [implicit, explicit] = canvas.getAllByText('А');
    expect(implicit.offsetWidth).toBe(explicit.offsetWidth);
    expect(implicit.offsetWidth).toBeLessThan(64);
    expect(canvas.getByText('52').offsetWidth).toBe(52);
    expect(canvas.getByText('Ряд').offsetWidth).toBe(260);
  },
};
