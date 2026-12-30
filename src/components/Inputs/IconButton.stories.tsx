import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import ArrowRightIcon from '@peresoberem-platform/ui-kit/icons/ArrowRight';
import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { IconButton } from '@peresoberem-platform/ui-kit';

const meta = {
  component: IconButton,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'size: lg, md, sm, xs, по умолчанию md. Размер иконки берётся из size независимо от count. iconSize принимает число в пикселях или имя размера: xs — 17,5 px, sm — 20 px, md — 29,5 px, lg — 69,5 px. variant: filled или outline, по умолчанию filled. color: включая main, emerald, yellowLight, greyLight и grey, по умолчанию main — жёлтая заливка, чёрные иконка и обводка. radius: small, base, large или circle; без пропа кнопка остаётся кругом. stroke включает обводку кнопки цветом иконки, по умолчанию выключен. rotated поворачивает иконку на 180° с переходом. secondaryColor принимает те же имена, что color, и на filled красит иконку. disabledVariant: filled, outline или muted, по умолчанию равен variant. icon — компонент иконки. count — необязательное число рядом с иконкой; без пропа числа нет, 0 показывается. Корень всегда button.',
      },
    },
  },
  args: {
    icon: <SettingIcon />,
    variant: 'filled',
    color: 'main',
    size: 'md',
    stroke: false,
    rotated: false,
    'aria-label': 'Добавить',
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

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

export const Playground: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Добавить' });
    await expect(button).toHaveStyle({
      width: '40px',
      height: '40px',
      padding: '5.25px',
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(16, 24, 32)',
      borderRadius: '50%',
      borderTopWidth: '0px',
    });
    await expect(button.querySelector('[data-icon-count]')).toBeNull();
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton variant="filled" aria-label="Заливка" icon={<SettingIcon />} />
      <IconButton variant="outline" color="subjects" aria-label="Контур" icon={<SettingIcon />} />
      <IconButton variant="outline" color="main" aria-label="Контур main" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Заливка' })).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'Контур' })).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(13, 223, 147)',
      borderTopWidth: '0px',
    });
    await expect(canvas.getByRole('button', { name: 'Контур main' })).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(16, 24, 32)',
    });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton size="lg" aria-label="Большая" icon={<SettingIcon />} />
      <IconButton size="md" aria-label="Средняя" icon={<SettingIcon />} />
      <IconButton size="sm" aria-label="Маленькая" icon={<SettingIcon />} />
      <IconButton size="xs" aria-label="Очень маленькая" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Большая' })).toHaveStyle({
      width: '80px',
      height: '80px',
      padding: '5.25px',
    });
    await expect(canvas.getByRole('button', { name: 'Средняя' })).toHaveStyle({
      width: '40px',
      height: '40px',
      padding: '5.25px',
    });
    await expect(canvas.getByRole('button', { name: 'Маленькая' })).toHaveStyle({
      width: '30px',
      height: '30px',
      padding: '5px',
    });
    await expect(canvas.getByRole('button', { name: 'Очень маленькая' })).toHaveStyle({
      width: '20px',
      height: '20px',
      padding: '1.25px',
    });

    const glyph = (name: string) => canvas.getByRole('button', { name }).querySelector('svg')!;
    await expect(glyph('Большая')).toHaveStyle({ width: '69.5px', height: '69.5px' });
    await expect(glyph('Средняя')).toHaveStyle({ width: '29.5px', height: '29.5px' });
    await expect(glyph('Маленькая')).toHaveStyle({ width: '20px', height: '20px' });
    await expect(glyph('Очень маленькая')).toHaveStyle({ width: '17.5px', height: '17.5px' });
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
        <IconButton
          key={secondaryColor}
          color="black"
          secondaryColor={secondaryColor}
          aria-label={secondaryColor}
          icon={<SettingIcon />}
        />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'white' })).toHaveStyle({
      color: 'rgb(255, 255, 255)',
    });
    await expect(canvas.getByRole('button', { name: 'black' })).toHaveStyle({
      color: 'rgb(16, 24, 32)',
    });
  },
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
        <IconButton key={color} color={color} aria-label={color} icon={<SettingIcon />} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'main' })).toHaveStyle({
      color: 'rgb(16, 24, 32)',
      backgroundColor: 'rgb(252, 215, 87)',
    });
    await expect(canvas.getByRole('button', { name: 'yellow' })).toHaveStyle({
      color: 'rgb(255, 255, 255)',
      backgroundColor: 'rgb(252, 215, 87)',
    });
    await expect(canvas.getByRole('button', { name: 'white' })).toHaveStyle({
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'blue' })).toHaveStyle({
      backgroundColor: 'rgb(34, 170, 224)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'blueLight' })).toHaveStyle({
      backgroundColor: 'rgb(183, 234, 255)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'emerald' })).toHaveStyle({
      backgroundColor: 'rgb(0, 149, 122)',
      color: 'rgb(255, 255, 255)',
    });
    await expect(canvas.getByRole('button', { name: 'yellowLight' })).toHaveStyle({
      backgroundColor: 'rgb(255, 242, 203)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'greyLight' })).toHaveStyle({
      backgroundColor: 'rgb(230, 230, 230)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'grey' })).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
  },
};

export const OutlineGrey: Story = {
  render: () => (
    <IconButton variant="outline" color="grey" aria-label="Контур grey" icon={<SettingIcon />} />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Контур grey' })).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
    });
  },
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton radius="small" aria-label="small" icon={<SettingIcon />} />
      <IconButton radius="base" aria-label="base" icon={<SettingIcon />} />
      <IconButton radius="large" aria-label="large" icon={<SettingIcon />} />
      <IconButton radius="circle" aria-label="circle" icon={<SettingIcon />} />
      <IconButton radius="circle" count={3} aria-label="circle count 3" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'small' })).toHaveStyle({
      width: '40px',
      height: '40px',
      borderRadius: '5px',
    });
    await expect(canvas.getByRole('button', { name: 'base' })).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByRole('button', { name: 'large' })).toHaveStyle({ borderRadius: '20px' });
    const circle = canvas.getByRole('button', { name: 'circle' });
    await expect(circle).toHaveStyle({ width: '40px', height: '40px', borderRadius: '50%' });
    const pill = canvas.getByRole('button', { name: 'circle count 3' });
    await expect(pill).toHaveStyle({ height: '40px' });
    expect(pill.getBoundingClientRect().width).toBeGreaterThan(40);
    expect(parseFloat(getComputedStyle(pill).borderRadius)).toBeGreaterThanOrEqual(20);
  },
};

export const Stroke: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton aria-label="Без обводки" icon={<SettingIcon />} />
      <IconButton stroke aria-label="С обводкой" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Без обводки' })).toHaveStyle({
      borderTopWidth: '0px',
    });
    const stroked = canvas.getByRole('button', { name: 'С обводкой' });
    await expect(stroked).toHaveStyle({
      borderTopStyle: 'solid',
      borderTopColor: 'rgb(16, 24, 32)',
    });
    await expect(specifiedBorderWidth(stroked)).toBe('1.5px');
  },
};

export const Rotated: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton variant="filled" color="white" aria-label="Прямая" icon={<ArrowRightIcon />} />
      <IconButton
        variant="filled"
        color="white"
        rotated
        aria-label="Повёрнутая"
        icon={<ArrowRightIcon />}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    const turned = canvas.getByRole('button', { name: 'Повёрнутая' }).firstElementChild as HTMLElement;
    await expect(turned).toHaveStyle({ transform: 'matrix(-1, 0, 0, -1, 0, 0)' });
  },
};

export const Count: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton count={3} aria-label="Заливка 3" icon={<SettingIcon />} />
      <IconButton variant="outline" color="subjects" count={3} aria-label="Контур 3" icon={<SettingIcon />} />
      <IconButton variant="outline" count={3} aria-label="Контур main 3" icon={<SettingIcon />} />
      <IconButton count={0} aria-label="Ноль 0" icon={<SettingIcon />} />
      <IconButton count={12} aria-label="Две цифры 12" icon={<SettingIcon />} />
      <IconButton color="subjects" count={3} aria-label="Subjects 3" icon={<SettingIcon />} />
      <IconButton radius="small" size="xs" count={3} aria-label="Квадрат 3" icon={<SettingIcon />} />
      <IconButton size="xs" count={3} aria-label="Круг xs 3" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('button', { name: 'Заливка 3' });
    await expect(filled).toHaveStyle({ width: '79.5px', height: '40px' });
    await expect(filled.querySelector('svg')).toHaveStyle({ width: '29.5px', height: '29.5px' });
    const filledCount = filled.querySelector('[data-icon-count]') as HTMLElement;
    await expect(filledCount).toHaveTextContent('3');
    await expect(filledCount).toHaveStyle({
      backgroundColor: 'rgb(255, 255, 255)',
      color: 'rgb(16, 24, 32)',
      height: '20px',
      fontSize: '15px',
    });

    const outline = canvas.getByRole('button', { name: 'Контур 3' });
    const outlineCount = outline.querySelector('[data-icon-count]') as HTMLElement;
    await expect(outline).toHaveStyle({ color: 'rgb(13, 223, 147)' });
    await expect(outlineCount).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(13, 223, 147)',
    });

    await expect(
      canvas.getByRole('button', { name: 'Контур main 3' }).querySelector('[data-icon-count]'),
    ).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(16, 24, 32)',
    });

    await expect(canvas.getByRole('button', { name: 'Ноль 0' }).querySelector('[data-icon-count]')).toHaveTextContent(
      '0',
    );

    const two = canvas.getByRole('button', { name: 'Две цифры 12' });
    await expect(two.querySelector('[data-icon-count]')).toHaveTextContent('12');
    await expect(two.getBoundingClientRect().width).toBeGreaterThan(filled.getBoundingClientRect().width);

    const subjects = canvas.getByRole('button', { name: 'Subjects 3' });
    await expect(subjects.querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(255, 255, 255)',
      color: 'rgb(16, 24, 32)',
    });

    const square = canvas.getByRole('button', { name: 'Квадрат 3' });
    await expect(square).toHaveStyle({ borderRadius: '5px' });
    await expect(square.querySelector('[data-icon-count]')).toHaveStyle({ borderRadius: '5px' });

    const circleXs = canvas.getByRole('button', { name: 'Круг xs 3' });
    await expect(circleXs.querySelector('[data-icon-count]')).toHaveStyle({ borderRadius: '5px' });
  },
};

export const CountDisabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton disabled count={3} aria-label="Заливка 3" icon={<SettingIcon />} />
      <IconButton variant="outline" color="subjects" disabled count={3} aria-label="Контур 3" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('button', { name: 'Заливка 3' });
    await expect(filled).toBeDisabled();
    await expect(filled.querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(255, 255, 255)',
      color: 'rgb(136, 135, 135)',
    });

    const outline = canvas.getByRole('button', { name: 'Контур 3' });
    await expect(outline).toBeDisabled();
    await expect(outline.querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconButton disabled aria-label="Заливка" icon={<SettingIcon />} />
      <IconButton variant="outline" color="subjects" disabled aria-label="Контур" icon={<SettingIcon />} />
      <IconButton
        variant="outline"
        color="subjects"
        stroke
        disabled
        aria-label="Контур с обводкой"
        icon={<SettingIcon />}
      />
      <IconButton disabledVariant="muted" disabled aria-label="Приглушённая" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('button', { name: 'Заливка' });
    await expect(filled).toBeDisabled();
    await expect(filled).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
      borderTopWidth: '0px',
    });

    const outline = canvas.getByRole('button', { name: 'Контур' });
    await expect(outline).toBeDisabled();
    await expect(outline).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
      borderTopWidth: '0px',
    });

    const disabledRing = canvas.getByRole('button', { name: 'Контур с обводкой' });
    await expect(disabledRing).toHaveStyle({
      borderTopStyle: 'solid',
      borderTopColor: 'rgb(136, 135, 135)',
    });
    await expect(specifiedBorderWidth(disabledRing)).toBe('1.5px');
  },
};

export const IconSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <IconButton aria-label="Настройки" data-testid="named" icon={<SettingIcon />} iconSize="sm" />
      <IconButton aria-label="Настройки 0" data-testid="pixels" icon={<SettingIcon />} iconSize={24.5} count={0} />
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

export const CountedSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['xs', 'sm', 'md', 'lg'] as const).map(size => (
        <IconButton key={size} size={size} count={0} aria-label={`Настройки ${size} 0`} icon={<SettingIcon />} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const [size, pixels] of Object.entries({ xs: 17.5, sm: 20, md: 29.5, lg: 69.5 })) {
      const icon = canvas.getByRole('button', { name: `Настройки ${size} 0` }).querySelector('svg');
      await expect(icon).toHaveStyle({ width: `${pixels}px`, height: `${pixels}px` });
    }
  },
};
