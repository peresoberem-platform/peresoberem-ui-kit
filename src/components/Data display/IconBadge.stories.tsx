import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import ArrowRightIcon from '@peresoberem-platform/ui-kit/icons/ArrowRight';
import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { IconBadge } from '@peresoberem-platform/ui-kit';

const iconColors = [
  'subjects', 'after', 'reasons', 'departments', 'rules',
  'ally', 'opposite', 'solution', 'costs', 'stages',
  'result', 'main', 'yellow', 'black', 'white',
  'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
  'grey',
] as const;

const colors = iconColors;

const meta = {
  component: IconBadge,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'Неинтерактивный значок. size: lg, md, sm, xs, по умолчанию md. Размер иконки берётся из size независимо от count. iconSize принимает число в пикселях или имя размера: xs — 17,5 px, sm — 20 px, md — 29,5 px, lg — 69,5 px. variant: filled или outline, по умолчанию filled. color: включая main, emerald, yellowLight, greyLight и grey, по умолчанию main. radius: small, base, large или circle; без пропа значок остаётся кругом. stroke включает обводку цветом иконки. rotated поворачивает иконку на 180°. secondaryColor принимает те же имена, что color, и на filled красит иконку. icon — компонент иконки. count — необязательное число рядом с иконкой; без пропа числа нет, 0 показывается. Свойств кнопки и disabled нет.',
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
  },
} satisfies Meta<typeof IconBadge>;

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
  render: (args) => <IconBadge data-testid="icon-badge" {...args} />,
  play: async ({ canvas }) => {
    const badge = canvas.getByTestId('icon-badge');
    await expect(badge.tagName).toBe('SPAN');
    await expect(badge).not.toHaveAttribute('tabindex');
    await expect(badge).toHaveStyle({
      width: '40px',
      height: '40px',
      padding: '5.25px',
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(16, 24, 32)',
      borderRadius: '50%',
      borderTopWidth: '0px',
    });
    const glyph = badge.querySelector('svg')!;
    await expect(glyph).toHaveStyle({ width: '29.5px', height: '29.5px' });
    await expect(badge.querySelector('[data-icon-count]')).toBeNull();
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
        <IconBadge data-testid={color} key={color} color={color} icon={<SettingIcon />} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('emerald')).toHaveStyle({
      backgroundColor: 'rgb(0, 149, 122)',
    });
    expect(colors).toContain('emerald');
    expect(canvas.getAllByTestId(/^(subjects|after|reasons|departments|rules|ally|opposite|solution|costs|stages|result|main|yellow|black|white|blueLight|blue|emerald|yellowLight|greyLight|grey)$/)).toHaveLength(
      colors.length,
    );
    await expect(canvas.getByTestId('yellowLight')).toHaveStyle({
      backgroundColor: 'rgb(255, 242, 203)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByTestId('grey')).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
  },
};

export const OutlineGrey: Story = {
  render: () => <IconBadge data-testid="outline-grey" variant="outline" color="grey" icon={<SettingIcon />} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('outline-grey')).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
    });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="icon-badge" variant="filled" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" variant="outline" color="subjects" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" variant="outline" color="main" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByTestId('icon-badge');
    await expect(badges[1]).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(13, 223, 147)',
    });
    await expect(badges[2]).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(16, 24, 32)',
    });
  },
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="small" radius="small" icon={<SettingIcon />} />
      <IconBadge data-testid="base" radius="base" icon={<SettingIcon />} />
      <IconBadge data-testid="large" radius="large" icon={<SettingIcon />} />
      <IconBadge data-testid="circle" radius="circle" icon={<SettingIcon />} />
      <IconBadge data-testid="pill" radius="circle" count={3} icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('small')).toHaveStyle({
      width: '40px',
      height: '40px',
      borderRadius: '5px',
    });
    await expect(canvas.getByTestId('base')).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByTestId('large')).toHaveStyle({ borderRadius: '20px' });
    await expect(canvas.getByTestId('circle')).toHaveStyle({
      width: '40px',
      height: '40px',
      borderRadius: '50%',
    });
    const pill = canvas.getByTestId('pill');
    await expect(pill).toHaveStyle({ height: '40px' });
    expect(pill.getBoundingClientRect().width).toBeGreaterThan(40);
    expect(parseFloat(getComputedStyle(pill).borderRadius)).toBeGreaterThanOrEqual(20);
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="icon-badge" size="lg" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" size="md" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" size="sm" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" size="xs" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByTestId('icon-badge');
    await expect(badges[0]).toHaveStyle({ width: '80px', height: '80px', padding: '5.25px' });
    await expect(badges[1]).toHaveStyle({ width: '40px', height: '40px', padding: '5.25px' });
    await expect(badges[2]).toHaveStyle({ width: '30px', height: '30px', padding: '5px' });
    await expect(badges[3]).toHaveStyle({ width: '20px', height: '20px', padding: '1.25px' });
  },
};

export const Stroke: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="icon-badge" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" stroke icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByTestId('icon-badge');
    await expect(badges[0]).toHaveStyle({ borderTopWidth: '0px' });
    await expect(badges[1]).toHaveStyle({
      borderTopStyle: 'solid',
      borderTopColor: 'rgb(16, 24, 32)',
    });
    await expect(specifiedBorderWidth(badges[1])).toBe('1.5px');
  },
};

export const Rotated: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="icon-badge" variant="filled" color="white" icon={<ArrowRightIcon />} />
      <IconBadge data-testid="icon-badge" variant="filled" color="white" rotated icon={<ArrowRightIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const turned = canvas.getAllByTestId('icon-badge')[1].firstElementChild as HTMLElement;
    await expect(turned).toHaveStyle({ transform: 'matrix(-1, 0, 0, -1, 0, 0)' });
  },
};

export const Count: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="filled" radius="small" count={3} icon={<SettingIcon />} />
      <IconBadge data-testid="outline" variant="outline" color="subjects" count={3} icon={<SettingIcon />} />
      <IconBadge data-testid="zero" count={0} icon={<SettingIcon />} />
      <IconBadge data-testid="wide" count={12} icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByTestId('filled');
    await expect(filled).toHaveStyle({ height: '40px' });
    await expect(filled.getBoundingClientRect().width).toBeGreaterThan(40);
    await expect(filled.querySelector('[data-icon-count]')).toHaveTextContent('3');
    await expect(filled.querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(255, 255, 255)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByTestId('outline').querySelector('[data-icon-count]')).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      color: 'rgb(13, 223, 147)',
    });
    await expect(canvas.getByTestId('zero').querySelector('[data-icon-count]')).toHaveTextContent('0');
    await expect(canvas.getByTestId('wide').getBoundingClientRect().width).toBeGreaterThan(
      filled.getBoundingClientRect().width,
    );
  },
};

export const IconTones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <IconBadge data-testid="icon-badge" color="subjects" secondaryColor="white" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" color="subjects" secondaryColor="black" icon={<SettingIcon />} />
      <IconBadge data-testid="icon-badge" variant="outline" color="subjects" secondaryColor="white" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const badges = canvas.getAllByTestId('icon-badge');
    await expect(badges[1]).toHaveStyle({ color: 'rgb(16, 24, 32)' });
    await expect(badges[2]).toHaveStyle({ color: 'rgb(13, 223, 147)' });
  },
};

export const IconSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <IconBadge data-testid="named" icon={<SettingIcon />} iconSize="sm" />
      <IconBadge data-testid="pixels" icon={<SettingIcon />} iconSize={24.5} count={0} />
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
