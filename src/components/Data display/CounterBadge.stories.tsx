import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import MoneyIcon from '@peresoberem-platform/ui-kit/icons/Money';
import { CounterBadge, type ButtonSize } from '@peresoberem-platform/ui-kit';

const iconColors = [
  'subjects', 'after', 'reasons', 'departments', 'rules',
  'ally', 'opposite', 'solution', 'costs', 'stages',
  'result', 'main', 'yellow', 'black', 'white',
  'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
  'grey',
] as const;

const sizes: ButtonSize[] = ['xl', 'lg', 'md', 'sm', 'xs'];
const heights: Record<ButtonSize, string> = { xl: '40px', lg: '30px', md: '30px', sm: '30px', xs: '20px' };
const textSizes: Record<ButtonSize, string> = { xl: '24px', lg: '24px', md: '18px', sm: '15px', xs: '15px' };
const paddings: Record<ButtonSize, number> = { xl: 10, lg: 10, md: 10, sm: 5, xs: 5 };
const gaps: Record<ButtonSize, number> = { xl: 10, lg: 10, md: 5, sm: 5, xs: 5 };

function badgeOf(ink: HTMLElement) {
  const badge = ink.parentElement;
  if (!(badge instanceof HTMLElement)) {
    throw new Error('CounterBadge root is missing');
  }
  return badge;
}

const meta = {
  component: CounterBadge,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'square фиксирует ширину по высоте выбранного размера. По умолчанию false. value — обязательное число, показывается как есть, включая 0. size: xl 40px и 24px, lg 30px и 24px, md 30px и 18px, sm 30px и 15px, xs 20px и 15px, по умолчанию md. Паддинг 10px на xl, lg и md, 5px на sm и xs. Зазор 10px на xl и lg, иначе 5px. Иконка всегда в боксе 20px. variant: filled или outline, по умолчанию filled. color: те же цвета, что у Badge, по умолчанию greyLight. radius: small, base, large или circle; без пропа угол 10px, на sm 5px. stroke включает обводку цветом числа. icon необязателен. iconPosition: start или end, по умолчанию start. weight: light 300, normal 400, medium 500 или large 700, по умолчанию medium. uppercase по умолчанию false. secondaryColor принимает те же имена, что color, и на filled красит число и иконку. По умолчанию ширина следует числу. Корень — span: без фокуса, hover и disabled.',
      },
    },
  },
  args: {
    value: 500,
    variant: 'filled',
    color: 'greyLight',
    size: 'md',
    square: false,
    stroke: false,
  },
} satisfies Meta<typeof CounterBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const badge = badgeOf(canvas.getByText('500', { selector: 'span > span' }));
    await expect(badge.tagName).toBe('SPAN');
    await expect(badge.tabIndex).toBe(-1);
    await expect(badge).toHaveStyle({
      height: '30px',
      fontSize: '18px',
      fontWeight: '500',
      backgroundColor: 'rgb(230, 230, 230)',
      color: 'rgb(16, 24, 32)',
      borderRadius: '10px',
    });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <CounterBadge value={500} variant="filled" />
      <CounterBadge value={500} variant="outline" color="subjects" />
    </div>
  ),
  play: async ({ canvas }) => {
    const outline = badgeOf(canvas.getAllByText('500', { selector: 'span > span' })[1]!);
    await expect(outline).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <CounterBadge key={size} size={size} value={500} icon={<MoneyIcon />} data-size={size} />
      ))}
      <CounterBadge value={5} data-size="short" />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const badge = badgeOf(canvas.getByText('500', { selector: `[data-size="${size}"] > span` }));
      await expect(badge).toHaveStyle({
        height: heights[size],
        fontSize: textSizes[size],
        paddingLeft: `${paddings[size]}px`,
        paddingRight: `${paddings[size]}px`,
        gap: `${gaps[size]}px`,
      });
      const slot = badge.querySelector('span')!;
      const border = parseFloat(getComputedStyle(badge).borderLeftWidth);
      expect(slot.getBoundingClientRect().width).toBe(20);
      expect(Math.round(slot.getBoundingClientRect().left - badge.getBoundingClientRect().left - border)).toBe(
        paddings[size],
      );
    }
    const medium = badgeOf(canvas.getByText('500', { selector: '[data-size="md"] > span' }));
    const mediumInk = medium.querySelector(':scope > span:last-child')!;
    const mediumIcon = medium.querySelector(':scope > span:first-child')!;
    const badgeMid = medium.getBoundingClientRect().top + medium.getBoundingClientRect().height / 2;
    expect(Math.abs(mediumInk.getBoundingClientRect().top + mediumInk.getBoundingClientRect().height / 2 - badgeMid)).toBeLessThan(1);
    expect(Math.abs(mediumIcon.getBoundingClientRect().top + mediumIcon.getBoundingClientRect().height / 2 - badgeMid)).toBeLessThan(1);
    expect(badgeOf(canvas.getByText('5', { selector: '[data-size="short"] > span' })).getBoundingClientRect().width).toBeLessThan(64);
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
        <CounterBadge key={color} color={color} value={500} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByText('500', { selector: 'span > span' }).map((ink) => ink.parentElement!);
    expect(badges).toHaveLength(iconColors.length);
    const blackIndex = iconColors.indexOf('black');
    await expect(badges[blackIndex]!).toHaveStyle({
      backgroundColor: 'rgb(16, 24, 32)',
      color: 'rgb(255, 255, 255)',
    });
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
        <CounterBadge key={secondaryColor} color="black" secondaryColor={secondaryColor} value={500} />
      ))}
    </div>
  ),
};

export const Stroke: Story = {
  render: () => <CounterBadge stroke value={500} />,
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <CounterBadge value={5} icon={<MoneyIcon />} />
      <CounterBadge value={500} icon={<MoneyIcon />} />
      <CounterBadge value={50000} icon={<MoneyIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const short = badgeOf(canvas.getByText('5', { selector: 'span > span' }));
    const long = badgeOf(canvas.getByText('50000', { selector: 'span > span' }));
    expect(long.getBoundingClientRect().width).toBeGreaterThan(short.getBoundingClientRect().width);
  },
};

export const IconPosition: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <CounterBadge value={500} icon={<MoneyIcon />} />
      <CounterBadge value={501} icon={<MoneyIcon />} iconPosition="end" />
    </div>
  ),
  play: async ({ canvas }) => {
    const start = badgeOf(canvas.getByText('500', { selector: 'span > span' }));
    const startSlot = start.querySelector('span')!;
    expect(startSlot.getBoundingClientRect().left).toBeLessThan(start.getBoundingClientRect().left + start.offsetWidth / 2);
    expect(startSlot.getBoundingClientRect().width).toBe(20);

    const end = badgeOf(canvas.getByText('501', { selector: 'span > span' }));
    const endSlot = end.querySelector('svg')!.parentElement!.parentElement!;
    expect(endSlot.getBoundingClientRect().left).toBeGreaterThan(end.getBoundingClientRect().left + end.offsetWidth / 2);
    expect(endSlot.getBoundingClientRect().width).toBe(20);
    const endBorder = parseFloat(getComputedStyle(end).borderRightWidth);
    expect(Math.round(end.getBoundingClientRect().right - endSlot.getBoundingClientRect().right - endBorder)).toBe(10);
  },
};

export const Weight: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <CounterBadge value={300} weight="light" />
      <CounterBadge value={700} weight="large" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(badgeOf(canvas.getByText('300', { selector: 'span > span' }))).toHaveStyle({ fontWeight: '300' });
    await expect(badgeOf(canvas.getByText('700', { selector: 'span > span' }))).toHaveStyle({ fontWeight: '700' });
  },
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <CounterBadge value={1} />
      <CounterBadge value={2} size="sm" />
      <CounterBadge value={3} radius="small" />
      <CounterBadge value={4} radius="base" />
      <CounterBadge value={5} radius="large" />
      <CounterBadge value={6} radius="circle" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(badgeOf(canvas.getByText('1', { selector: 'span > span' }))).toHaveStyle({ borderRadius: '10px' });
    await expect(badgeOf(canvas.getByText('2', { selector: 'span > span' }))).toHaveStyle({ borderRadius: '5px' });
    await expect(badgeOf(canvas.getByText('3', { selector: 'span > span' }))).toHaveStyle({ borderRadius: '5px' });
    await expect(badgeOf(canvas.getByText('4', { selector: 'span > span' }))).toHaveStyle({ borderRadius: '10px' });
    await expect(badgeOf(canvas.getByText('5', { selector: 'span > span' }))).toHaveStyle({ borderRadius: '20px' });
    const circle = badgeOf(canvas.getByText('6', { selector: 'span > span' }));
    expect(parseFloat(getComputedStyle(circle).borderRadius)).toBeGreaterThanOrEqual(circle.offsetHeight / 2);
  },
};

export const Uppercase: Story = {
  render: () => <CounterBadge uppercase value={500} />,
  play: async ({ canvas }) => {
    await expect(badgeOf(canvas.getByText('500', { selector: 'span > span' }))).toHaveStyle({ textTransform: 'uppercase' });
  },
};

export const Zero: Story = {
  render: () => <CounterBadge value={0} />,
  play: async ({ canvas }) => {
    await expect(badgeOf(canvas.getByText('0', { selector: 'span > span' }))).toBeVisible();
  },
};

export const Square: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, width: 100 }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <CounterBadge key={size} data-testid={size} size={size} square value={size === 'xs' ? 123456 : 7} />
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
