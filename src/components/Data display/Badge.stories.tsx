import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus';
import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { Badge, type ButtonSize } from '@peresoberem-platform/ui-kit';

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
  component: Badge,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'iconStroke добавляет вокруг иконки круглую рамку её цвета. stroke задаёт внешнюю рамку компонента. width принимает число в пикселях, auto (по содержимому, по умолчанию), full (по ширине родителя) или square (по высоте, без боковых отступов). Пример: width={52}, width="auto", width="square" или width="full". Скругление задаёт radius. size: xl 40px и 18px, lg 30px и 18px, md 30px и 15px, sm 25px и 15px, xs 20px и 15px, по умолчанию md. lg совпадает с md во всём, кроме текста. variant: filled или outline, по умолчанию filled. color: те же цвета, что у Button, включая yellowLight, greyLight и grey, по умолчанию main. radius: small, base, large или circle; без пропа угол 10px. stroke включает обводку цветом подписи. icon необязателен. iconPosition: start или end, по умолчанию start. При start иконка слева: xl 40px вплотную, lg, md и sm 20px с отступом 5px, xs 20px вплотную. При end иконка справа с тем же отступом. weight: light 300, normal 400, medium 500 или large 700, по умолчанию normal. uppercase по умолчанию false. secondaryColor принимает те же имена, что color, и на filled красит подпись и иконку. По умолчанию ширина следует подписи. Корень — span: без фокуса, hover и disabled.',
      },
    },
  },
  args: {
    children: 'Значок',
    variant: 'filled',
    color: 'main',
    size: 'md',
    width: 'auto',
    stroke: false,
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const IconStroke: Story = {
  args: {
    icon: <PlusIcon />,
    iconStroke: true,
    secondaryColor: 'black',
    color: 'yellow',
    radius: 'small',
  },
  play: async ({ canvas, args }) => {
    const host = canvas.getByText(String(args.children));
    await expect(host.tagName).toBe('SPAN');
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
    const badge = canvas.getByText('Значок');
    await expect(badge.tagName).toBe('SPAN');
    await expect(badge.tabIndex).toBe(-1);
    await expect(badge).toHaveStyle({
      height: '30px',
      backgroundColor: 'rgb(252, 215, 87)',
      borderRadius: '10px',
    });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge variant="filled">filled</Badge>
      <Badge variant="outline" color="subjects">
        outline
      </Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Badge key={size} size={size} icon={<SettingIcon />}>
          {size}
        </Badge>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const iconBox: Record<ButtonSize, number> = { xl: 40, lg: 20, md: 20, sm: 20, xs: 20 };
    for (const size of sizes) {
      const badge = canvas.getByText(size);
      await expect(badge).toHaveStyle({ height: heights[size], fontSize: textSizes[size] });
      const slot = badge.querySelector('span');
      expect(slot?.getBoundingClientRect().width).toBe(iconBox[size]);
      if (size === 'lg' || size === 'md') {
        expect(Math.round(slot!.getBoundingClientRect().left - badge.getBoundingClientRect().left)).toBe(5);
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
        <Badge key={secondaryColor} color="black" secondaryColor={secondaryColor}>
          {secondaryColor}
        </Badge>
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
        <Badge key={color} color={color}>
          {color}
        </Badge>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const color of iconColors) {
      expect(canvas.getByText(color)).toBeTruthy();
    }
    await expect(canvas.getByText('yellowLight')).toHaveStyle({
      backgroundColor: 'rgb(255, 242, 203)',
      color: 'rgb(16, 24, 32)',
    });
  },
};

export const Stroke: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge>Без обводки</Badge>
      <Badge stroke>Обводка</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Без обводки')).toHaveStyle({ borderTopWidth: '0px' });
    const stroked = canvas.getByText('Обводка');
    await expect(stroked).toHaveStyle({
      borderTopStyle: 'solid',
      borderTopColor: 'rgb(16, 24, 32)',
    });
    await expect(specifiedBorderWidth(stroked)).toBe('1.5px');
  },
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge icon={<SettingIcon />}>С иконкой</Badge>
      <Badge>Коротко</Badge>
      <Badge>Длинная подпись значка</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    const short = canvas.getByText('Коротко');
    const long = canvas.getByText('Длинная подпись значка');
    expect(long.getBoundingClientRect().width).toBeGreaterThan(short.getBoundingClientRect().width);
  },
};

export const IconPosition: Story = {
  render: () => (
    <Badge icon={<SettingIcon />} iconPosition="end">
      Справа
    </Badge>
  ),
  play: async ({ canvas }) => {
    const badge = canvas.getByText('Справа');
    const slot = badge.querySelector('span')!;
    expect(slot.getBoundingClientRect().left).toBeGreaterThan(badge.getBoundingClientRect().left + badge.offsetWidth / 2);
    expect(slot.getBoundingClientRect().width).toBe(20);
    expect(Math.round(badge.getBoundingClientRect().right - slot.getBoundingClientRect().right)).toBe(5);
  },
};

export const Weight: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge weight="light">light</Badge>
      <Badge weight="large">large</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('light')).toHaveStyle({ fontWeight: '300' });
    await expect(canvas.getByText('large')).toHaveStyle({ fontWeight: '700' });
  },
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge>стандарт</Badge>
      <Badge radius="small">small</Badge>
      <Badge radius="base">base</Badge>
      <Badge radius="large">large</Badge>
      <Badge radius="circle">circle</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText('стандарт')).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByText('small')).toHaveStyle({ borderRadius: '5px' });
    await expect(canvas.getByText('base')).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByText('large')).toHaveStyle({ borderRadius: '20px' });
    const circle = canvas.getByText('circle');
    expect(parseFloat(getComputedStyle(circle).borderRadius)).toBeGreaterThanOrEqual(circle.offsetHeight / 2);
  },
};

export const Uppercase: Story = {
  render: () => <Badge uppercase>Как есть</Badge>,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Как есть')).toHaveStyle({ textTransform: 'uppercase' });
  },
};

export const Square: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size, index) => (
        <Badge key={size} width="square" size={size} radius="small">
          {index + 1}
        </Badge>
      ))}
      <Badge>Текст</Badge>
      <Badge width="auto">Текст</Badge>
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
        <Badge key={size} data-testid={size} size={size} width="square">{size === 'xs' ? '123456' : '7'}</Badge>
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
      <Badge>А</Badge>
      <Badge width="auto">А</Badge>
      <Badge width={52}>52</Badge>
      <Badge width="full">Ряд</Badge>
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

export const OptionalIconStroke: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge icon={<SettingIcon />}>По умолчанию</Badge>
      <Badge stroke iconStroke={false} icon={<SettingIcon />}>Внешняя рамка</Badge>
      <Badge iconStroke>Без иконки</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const label of ['По умолчанию', 'Внешняя рамка']) {
      const slot = canvas.getByText(label).firstElementChild!;
      await expect(getComputedStyle(slot).boxShadow).toBe('none');
    }
    await expect(canvas.getByText('Без иконки').childElementCount).toBe(0);
  },
};

export const IconStrokeSizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-2">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-2">
          {(['start', 'end'] as const).map((position) => (
            <Badge key={position} size={size} radius="small" stroke iconStroke
              icon={<PlusIcon />} iconPosition={position}>
              {size} {position}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      for (const position of ['start', 'end']) {
        const host = canvas.getByText(size + ' ' + position);
        const slot = host.firstElementChild!;
        const circle = slot.getBoundingClientRect();
        const glyph = slot.querySelector('svg')!.getBoundingClientRect();
        await expect(circle.width).toBe(circle.height);
        await expect(circle.width).toBe(size === 'xl' ? 40 : 20);
        await expect(glyph.width).toBe(circle.width);
        await expect(glyph.height).toBe(circle.height);
      }
    }
  },
};
