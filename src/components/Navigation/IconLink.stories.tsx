import { useCallback } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';

import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { IconLink } from '@peresoberem-platform/ui-kit';

const iconColors = [
  'subjects', 'after', 'reasons', 'departments', 'rules',
  'ally', 'opposite', 'solution', 'costs', 'stages',
  'result', 'main', 'yellow', 'black', 'white',
  'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
  'grey',
] as const;

function specifiedBorderWidth(element: Element) {
  let width = '';

  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) {
        try {
          if (!element.matches(rule.selectorText)) continue;
        } catch {
          continue;
        }
        const specified = rule.style.borderTopWidth || rule.style.borderWidth;
        if (specified) width = resolveSpecifiedLength(element, specified);
        else if (rule.style.border.includes('1.5px')) width = '1.5px';
        continue;
      }
      if ('cssRules' in rule) visit((rule as CSSGroupingRule).cssRules);
    }
  };

  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules);
    } catch {
      continue;
    }
  }

  return width;
}

function resolveSpecifiedLength(element: Element, value: string) {
  const variable = /^var\((--[^,\s)]+)/.exec(value.trim())?.[1];
  if (variable == null) return value;
  return getComputedStyle(element).getPropertyValue(variable).trim() || value;
}

const meta = {
  component: IconLink,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'size: lg, md, sm, xs, по умолчанию md. Размер иконки берётся из size независимо от count. iconSize принимает число в пикселях или имя размера: xs — 17,5 px, sm — 20 px, md — 29,5 px, lg — 69,5 px. variant, color, radius, stroke, secondaryColor, icon и count совпадают с IconButton, включая yellowLight, greyLight и grey. radius: small, base, large или circle; без пропа ссылка остаётся кругом. count — необязательное число рядом с иконкой; без пропа числа нет, 0 показывается. disabled и disabledVariant: filled, outline или muted, по умолчанию равен variant. Отключённая ссылка остаётся в порядке табуляции, не показывает hover-тень и не переходит. href задаёт адрес якоря. component рисует переданный элемент и получает его пропы; собственного пропа to у пакета нет.',
      },
    },
  },
  args: {
    icon: <SettingIcon />,
    href: '#icon',
    variant: 'filled',
    color: 'main',
    size: 'md',
    stroke: false,
    disabled: false,
    'aria-label': 'Настройки',
  },
} satisfies Meta<typeof IconLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Настройки' });
    await expect(link.tagName).toBe('A');
    await expect(link).toHaveAttribute('href', '#icon');
    await expect(link).toHaveStyle({ width: '40px', height: '40px', backgroundColor: 'rgb(252, 215, 87)' });
    await expect(link.querySelector('[data-icon-count]')).toBeNull();
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconLink href="#filled" aria-label="filled" icon={<SettingIcon />} />
      <IconLink href="#outline" variant="outline" color="subjects" aria-label="outline" icon={<SettingIcon />} />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <IconLink key={size} href={`#${size}`} size={size} aria-label={size} icon={<SettingIcon />} />
      ))}
    </div>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconLink href="#small" radius="small" aria-label="small" icon={<SettingIcon />} />
      <IconLink href="#base" radius="base" aria-label="base" icon={<SettingIcon />} />
      <IconLink href="#large" radius="large" aria-label="large" icon={<SettingIcon />} />
      <IconLink href="#circle" radius="circle" aria-label="circle" icon={<SettingIcon />} />
      <IconLink href="#pill" radius="circle" count={3} aria-label="circle count 3" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'small' })).toHaveStyle({
      width: '40px',
      height: '40px',
      borderRadius: '5px',
    });
    await expect(canvas.getByRole('link', { name: 'base' })).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByRole('link', { name: 'large' })).toHaveStyle({ borderRadius: '20px' });
    await expect(canvas.getByRole('link', { name: 'circle' })).toHaveStyle({
      width: '40px',
      height: '40px',
      borderRadius: '50%',
    });
    const pill = canvas.getByRole('link', { name: 'circle count 3' });
    await expect(pill).toHaveStyle({ height: '40px' });
    expect(pill.getBoundingClientRect().width).toBeGreaterThan(40);
    expect(parseFloat(getComputedStyle(pill).borderRadius)).toBeGreaterThanOrEqual(20);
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
        <IconLink
          key={secondaryColor}
          href={`#${secondaryColor}`}
          color="black"
          secondaryColor={secondaryColor}
          aria-label={secondaryColor}
          icon={<SettingIcon />}
        />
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
        <IconLink key={color} href={`#${color}`} color={color} aria-label={color} icon={<SettingIcon />} />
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
    await expect(canvas.getByRole('link', { name: 'grey' })).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
  },
};

export const OutlineGrey: Story = {
  render: () => (
    <IconLink href="#grey-outline" variant="outline" color="grey" aria-label="Контур grey" icon={<SettingIcon />} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Контур grey' })).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
    });
  },
};

export const Stroke: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconLink href="#plain" aria-label="Без обводки" icon={<SettingIcon />} />
      <IconLink href="#stroke" stroke aria-label="Обводка" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Без обводки' })).toHaveStyle({
      borderTopWidth: '0px',
    });
    const stroked = canvas.getByRole('link', { name: 'Обводка' });
    await expect(stroked).toHaveStyle({
      borderTopStyle: 'solid',
      borderTopColor: 'rgb(16, 24, 32)',
    });
    await expect(specifiedBorderWidth(stroked)).toBe('1.5px');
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
      <IconLink component={RouteAnchor} to="/settings" aria-label="Маршрут" icon={<SettingIcon />} />
    );
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Маршрут' });
    await expect(link).toHaveAttribute('data-route', '/settings');
    await expect(link).toHaveAttribute('href', '/settings');
  },
};

export const Count: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconLink href="#filled" count={3} aria-label="Заливка 3" icon={<SettingIcon />} />
      <IconLink href="#outline" variant="outline" color="subjects" count={3} aria-label="Контур 3" icon={<SettingIcon />} />
      <IconLink href="#wide" count={12} aria-label="Две цифры 12" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('link', { name: 'Заливка 3' });
    await expect(filled).toHaveStyle({ height: '40px' });
    await expect(filled.getBoundingClientRect().width).toBeGreaterThan(40);
    await expect(filled.querySelector('[data-icon-count]')).toHaveTextContent('3');
    await expect(filled.querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(255, 255, 255)',
      color: 'rgb(16, 24, 32)',
    });

    await expect(canvas.getByRole('link', { name: 'Контур 3' }).querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(13, 223, 147)',
    });

    const two = canvas.getByRole('link', { name: 'Две цифры 12' });
    await expect(two.getBoundingClientRect().width).toBeGreaterThan(filled.getBoundingClientRect().width);
  },
};

export const CountDisabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconLink href="#filled-off" disabled count={3} aria-label="Заливка 3" icon={<SettingIcon />} />
      <IconLink
        href="#outline-off"
        variant="outline"
        color="subjects"
        disabled
        count={3}
        aria-label="Контур 3"
        icon={<SettingIcon />}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Заливка 3' }).querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(255, 255, 255)',
      color: 'rgb(136, 135, 135)',
    });
    await expect(canvas.getByRole('link', { name: 'Контур 3' }).querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconLink href="#sink" disabled aria-label="Заливка" icon={<SettingIcon />} />
      <IconLink href="#outline" variant="outline" color="subjects" disabled aria-label="Контур" icon={<SettingIcon />} />
      <IconLink
        href="#muted"
        color="subjects"
        disabled
        disabledVariant="muted"
        aria-label="Приглушённая"
        icon={<SettingIcon />}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('link', { name: 'Заливка' });
    await expect(filled).toHaveAttribute('aria-disabled', 'true');
    await expect(filled.tabIndex).not.toBe(-1);
    await expect(filled).toHaveStyle({ backgroundColor: 'rgb(136, 135, 135)', color: 'rgb(255, 255, 255)' });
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

export const IconSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <IconLink href="#settings" aria-label="Настройки" data-testid="named" icon={<SettingIcon />} iconSize="sm" />
      <IconLink href="#settings" aria-label="Настройки 0" data-testid="pixels" icon={<SettingIcon />} iconSize={24.5} count={0} />
    </div>
  ),
  play: async ({ canvas }) => {
    const named = canvas.getByTestId('named');
    const pixels = canvas.getByTestId('pixels');
    await expect(named.querySelector('svg')).toHaveStyle({ width: '20px', height: '20px' });
    await expect(pixels.querySelector('svg')).toHaveStyle({ width: '24.5px', height: '24.5px' });
    await expect(pixels).not.toHaveAttribute('iconsize');
    await expect(pixels).toHaveStyle({ height: '40px' });
  },
};
