import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import MinusIcon from '@peresoberem-platform/ui-kit/icons/Minus';
import MoneyIcon from '@peresoberem-platform/ui-kit/icons/Money';
import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus';
import { BadgeGroup, CounterBadge, IconButton, Separator } from '@peresoberem-platform/ui-kit';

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
  component: BadgeGroup,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'color: те же имена, что у Badge; без пропа группа прозрачная. variant: filled или outline, по умолчанию filled. radius: small, base, large или circle; без пропа угол 10px, если есть заливка или stroke. stroke рисует рамку 1.5px: без color — серую, с color — цветом чернил Badge. gap и padding — число шагов по 5px, по умолчанию 0: gap={2} даёт зазор 10px, padding={1} даёт отступ 5px. Separator передают ребёнком только между нужными частями. Смешанный зазор собирают вложенной прозрачной группой. Корень — div: сама группа не кнопка и не в порядке табуляции.',
      },
    },
  },
  args: {
    gap: 0,
    padding: 0,
    stroke: false,
  },
} satisfies Meta<typeof BadgeGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <BadgeGroup {...args} aria-label="Прозрачная группа">
      <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
      <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
    </BadgeGroup>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByLabelText('Прозрачная группа');
    const minus = canvas.getByRole('button', { name: 'Уменьшить' });
    const plus = canvas.getByRole('button', { name: 'Увеличить' });

    await expect(group.tagName).toBe('DIV');
    await expect(group.tabIndex).toBe(-1);
    await expect(group).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      paddingTop: '0px',
      gap: '0px',
    });
    await expect(plus.getBoundingClientRect().left - minus.getBoundingClientRect().right).toBe(0);
  },
};

export const Filled: Story = {
  render: () => (
    <BadgeGroup color="main" padding={1} gap={2} aria-label="Жёлтая плашка">
      <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
      <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
    </BadgeGroup>
  ),
  play: async ({ canvas }) => {
    const group = canvas.getByLabelText('Жёлтая плашка');
    await expect(group).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      borderRadius: '10px',
      paddingTop: '5px',
      gap: '10px',
    });
  },
};

export const Stroke: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BadgeGroup stroke aria-label="Прозрачная с обводкой">
        <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
        <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
      </BadgeGroup>
      <BadgeGroup color="main" stroke padding={1} aria-label="Жёлтая с обводкой">
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
      <BadgeGroup variant="outline" color="subjects" aria-label="Контур subjects">
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    const transparent = canvas.getByLabelText('Прозрачная с обводкой');
    const filled = canvas.getByLabelText('Жёлтая с обводкой');
    const outline = canvas.getByLabelText('Контур subjects');

    await expect(transparent).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      borderTopColor: 'rgb(136, 135, 135)',
      borderRadius: '10px',
    });
    await expect(specifiedBorderWidth(transparent)).toBe('1.5px');
    await expect(filled).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      borderTopColor: 'rgb(16, 24, 32)',
    });
    await expect(specifiedBorderWidth(filled)).toBe('1.5px');
    await expect(outline).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
  },
};

export const Gap: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <BadgeGroup gap={2} aria-label="Зазор два шага">
        <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
        <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
      </BadgeGroup>
      <BadgeGroup gap={-1} aria-label="Отрицательный зазор">
        <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
        <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
      </BadgeGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    const spaced = canvas.getByLabelText('Зазор два шага');
    const negative = canvas.getByLabelText('Отрицательный зазор');
    const spacedButtons = spaced.querySelectorAll('button');
    const negativeButtons = negative.querySelectorAll('button');

    await expect(spaced).toHaveStyle({ gap: '10px' });
    expect(spacedButtons[1]!.getBoundingClientRect().left - spacedButtons[0]!.getBoundingClientRect().right).toBe(
      10,
    );
    await expect(negative).toHaveStyle({ gap: '0px' });
    expect(
      negativeButtons[1]!.getBoundingClientRect().left - negativeButtons[0]!.getBoundingClientRect().right,
    ).toBe(0);
  },
};

export const Padding: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BadgeGroup color="main" padding={1} aria-label="Паддинг один шаг">
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
      <BadgeGroup color="main" padding={2} aria-label="Паддинг два шага">
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
      <BadgeGroup color="main" padding={-2} aria-label="Отрицательный паддинг">
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    const one = canvas.getByLabelText('Паддинг один шаг');
    const two = canvas.getByLabelText('Паддинг два шага');
    const negative = canvas.getByLabelText('Отрицательный паддинг');
    const oneChild = one.firstElementChild!;
    const twoChild = two.firstElementChild!;

    await expect(one).toHaveStyle({ paddingTop: '5px' });
    await expect(two).toHaveStyle({ paddingTop: '10px' });
    await expect(negative).toHaveStyle({ paddingTop: '0px' });
    expect(oneChild.getBoundingClientRect().top - one.getBoundingClientRect().top).toBe(5);
    expect(twoChild.getBoundingClientRect().top - two.getBoundingClientRect().top).toBe(10);
  },
};

export const WithSeparator: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <BadgeGroup gap={1} aria-label="С разделителем">
        <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
        <Separator />
        <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
      <BadgeGroup aria-label="Без разделителя">
        <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
        {null}
        <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
        <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
      </BadgeGroup>
    </div>
  ),
  play: async ({ canvas }) => {
    const withSeparator = canvas.getByLabelText('С разделителем');
    const withoutSeparator = canvas.getByLabelText('Без разделителя');
    const separators = withSeparator.querySelectorAll('[role="separator"]');
    const minus = withSeparator.querySelector('button')!;
    const separator = separators[0]!;

    await expect(separators).toHaveLength(1);
    await expect(withoutSeparator.querySelectorAll('[role="separator"]')).toHaveLength(0);
    await expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator.getBoundingClientRect().width).toBe(1.5);
    expect(separator.getBoundingClientRect().height).toBe(withSeparator.getBoundingClientRect().height);
    expect(separator.getBoundingClientRect().left - minus.getBoundingClientRect().right).toBe(5);
  },
};

export const Nested: Story = {
  render: () => (
    <BadgeGroup color="main" padding={2} gap={2} aria-label="Внешняя группа">
      <CounterBadge
        value={500}
        icon={<MoneyIcon />}
        iconPosition="end"
        variant="outline"
        color="black"
        size="xs"
      />
      <BadgeGroup gap={1} aria-label="Внутренняя группа">
        <IconButton size="xs" variant="outline" color="main" aria-label="Уменьшить" icon={<MinusIcon />} />
        <Separator />
        <IconButton size="xs" variant="outline" color="main" aria-label="Увеличить" icon={<PlusIcon />} />
      </BadgeGroup>
    </BadgeGroup>
  ),
  play: async ({ canvas }) => {
    const outer = canvas.getByLabelText('Внешняя группа');
    const inner = canvas.getByLabelText('Внутренняя группа');
    const amount = outer.firstElementChild!;
    const minus = inner.querySelector('button')!;
    const separator = inner.querySelector('[role="separator"]')!;

    await expect(outer).toHaveStyle({ gap: '10px', paddingTop: '10px' });
    await expect(inner).toHaveStyle({
      gap: '5px',
      paddingTop: '0px',
      backgroundColor: 'rgba(0, 0, 0, 0)',
    });
    await expect(amount).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
    expect(inner.getBoundingClientRect().left - amount.getBoundingClientRect().right).toBe(10);
    expect(separator.getBoundingClientRect().left - minus.getBoundingClientRect().right).toBe(5);
  },
};

export const Radius: Story = {
  render: () => (
    <BadgeGroup color="main" radius="small" padding={1} aria-label="Малый радиус">
      <CounterBadge value={500} icon={<MoneyIcon />} iconPosition="end" color="yellowLight" size="xs" />
    </BadgeGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Малый радиус')).toHaveStyle({ borderRadius: '5px' });
  },
};
