import { useCallback } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';

import { Pagination } from '@peresoberem-platform/ui-kit';

async function restPointer(item: HTMLElement, hover: (element: HTMLElement) => Promise<void>) {
  if (import.meta.env.MODE === 'test') {
    const { userEvent } = await import('vitest/browser');
    await userEvent.hover(item);
    return;
  }
  await hover(item);
}

function visibleLabels(nav: HTMLElement) {
  return [...nav.querySelectorAll('li')].map((cell) => {
    const control = cell.querySelector('button, a');
    if (control == null) return '...';
    return control.getAttribute('aria-label') ?? control.textContent ?? '';
  });
}

function stepGlyphViewBox(step: HTMLElement) {
  return step.querySelector('svg')?.getAttribute('viewBox');
}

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
  component: Pagination,
  tags: ['autodocs', 'beta'],
  args: {
    count: 11,
  },
  parameters: {
    layout: 'padded',
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'count — число страниц, нумерация с 1. page задаёт текущую страницу снаружи, defaultPage — старт без page, по умолчанию 1. onChange получает событие и номер следующей страницы. siblingCount и boundaryCount задают ширину окна, по умолчанию 1. renderItem получает page, type, selected, disabled и onClick и может вернуть свой Pagination.Item. Pagination.Item без component — кнопка; component рисует переданный элемент и получает его пропы, своего пропа to нет. aria-label по умолчанию: Страницы, Предыдущая страница, Следующая страница.',
      },
    },
  },
  argTypes: {
    count: { control: 'number', description: 'Число страниц. Нумерация начинается с 1.' },
    page: { control: 'number', description: 'Текущая страница при управлении снаружи.' },
    defaultPage: { control: 'number', description: 'Стартовая страница без page. По умолчанию 1.' },
    onChange: { description: 'Событие и номер страницы после выбора пункта или шага.' },
    siblingCount: { control: 'number', description: 'Соседи текущей страницы. По умолчанию 1.' },
    boundaryCount: { control: 'number', description: 'Страницы у краёв ряда. По умолчанию 1.' },
    renderItem: { control: false, description: 'Рисует пункт окна. По умолчанию Pagination.Item.' },
    className: { control: 'text' },
    'aria-label': { control: 'text', description: 'Имя ориентира. По умолчанию Страницы.' },
  },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    count: 11,
    defaultPage: 6,
  },
  play: async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: 'Страницы' });
    await expect(nav).toHaveStyle({ height: '20px' });
    const items = nav.querySelectorAll('li');
    expect(items[1]!.getBoundingClientRect().left - items[0]!.getBoundingClientRect().right).toBeCloseTo(5, 0);
    await expect(visibleLabels(nav)).toEqual([
      'Предыдущая страница',
      '1',
      '...',
      '5',
      '6',
      '7',
      '...',
      '11',
      'Следующая страница',
    ]);

    const current = canvas.getByRole('button', { name: '6' });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(current).toHaveStyle({
      height: '20px',
      backgroundColor: 'rgb(252, 215, 87)',
      borderRadius: '5px',
      textDecorationLine: 'none',
    });

    const ordinary = canvas.getByRole('button', { name: '1' });
    await expect(ordinary).not.toHaveAttribute('aria-current');
    await expect(ordinary).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
    await expect(['none', '0px', '0px 0px']).toContain(getComputedStyle(ordinary).translate);
    await expect(ordinary.firstElementChild).toBeNull();

    const previous = canvas.getByRole('button', { name: 'Предыдущая страница' });
    const next = canvas.getByRole('button', { name: 'Следующая страница' });
    await expect(previous).toHaveStyle({
      width: '20px',
      height: '20px',
    });
    await expect(next).toHaveStyle({
      width: '20px',
      height: '20px',
    });
    await expect(specifiedBorderWidth(previous)).toBe('1.5px');
    await expect(specifiedBorderWidth(next)).toBe('1.5px');
    await expect(stepGlyphViewBox(previous)).toBe('0 0 30 30');
    await expect(stepGlyphViewBox(next)).toBe('0 0 30 30');

    for (const mark of canvas.getAllByText('...')) {
      const gap = mark.closest('[aria-hidden="true"]') as HTMLElement | null;
      await expect(gap).not.toBeNull();
      expect(gap?.tabIndex).toBe(-1);
    }

    await userEvent.click(canvas.getByRole('button', { name: '7' }));
    await expect(canvas.getByRole('button', { name: '7' })).toHaveAttribute('aria-current', 'page');
  },
};

export const Window: Story = {
  args: {
    count: 11,
    defaultPage: 6,
    siblingCount: 0,
    boundaryCount: 2,
  },
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Страницы' });
    await expect(visibleLabels(nav)).toEqual([
      'Предыдущая страница',
      '1',
      '2',
      '...',
      '6',
      '...',
      '10',
      '11',
      'Следующая страница',
    ]);
  },
};

export const Controlled: Story = {
  args: {
    count: 11,
    page: 3,
    onChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await expect(canvas.getByRole('button', { name: '3' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('button', { name: '4' }));
    await expect(args.onChange).toHaveBeenCalled();
    const [, nextPage] = (args.onChange as ReturnType<typeof fn>).mock.calls.at(-1)!;
    await expect(nextPage).toBe(4);
    await expect(canvas.getByRole('button', { name: '3' })).toHaveAttribute('aria-current', 'page');
  },
};

export const Hover: Story = {
  args: {
    count: 11,
    defaultPage: 6,
  },
  play: async ({ canvas, userEvent }) => {
    const ordinary = canvas.getByRole('button', { name: '5' });
    await restPointer(ordinary, (element) => userEvent.hover(element));
    if (import.meta.env.MODE === 'test') {
      await waitFor(() => {
        expect(getComputedStyle(ordinary).backgroundColor).toBe('rgb(230, 230, 230)');
      });
    }

    const current = canvas.getByRole('button', { name: '6' });
    await restPointer(current, (element) => userEvent.hover(element));
    if (import.meta.env.MODE === 'test') {
      await waitFor(() => {
        expect(getComputedStyle(current).backgroundColor).toBe('rgb(252, 215, 87)');
      });
    }
  },
};

export const DisabledStep: Story = {
  args: {
    count: 11,
    defaultPage: 11,
    onChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    const nav = canvas.getByRole('navigation', { name: 'Страницы' });
    const next = canvas.getByRole('button', { name: 'Следующая страница' });
    await expect(nav.querySelectorAll('li').length).toBeGreaterThan(1);
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expect(next.tabIndex).not.toBe(-1);
    await expect(next).toHaveStyle({
      color: 'rgb(136, 135, 135)',
      width: '20px',
      height: '20px',
    });
    await expect(specifiedBorderWidth(next)).toBe('1.5px');
    await expect(stepGlyphViewBox(next)).toBe('0 0 30 30');
    await userEvent.click(next);
    await expect(args.onChange).not.toHaveBeenCalled();
    await expect(canvas.getByRole('button', { name: '11' })).toHaveAttribute('aria-current', 'page');
    next.blur();
    await expect(next).not.toHaveFocus();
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
      <Pagination
        count={11}
        defaultPage={6}
        renderItem={(item) => (
          <Pagination.Item
            component={RouteAnchor}
            to={`/items${item.page === 1 || item.page == null ? '' : `?page=${item.page}`}`}
            {...item}
          />
        )}
      />
    );
  },
  play: async ({ canvas }) => {
    const current = canvas.getByRole('link', { name: '6' });
    await expect(current).toHaveAttribute('data-route', '/items?page=6');
    const next = canvas.getByRole('link', { name: 'Следующая страница' });
    await expect(next).toHaveAttribute('data-route', '/items?page=7');
    await expect(next).toHaveStyle({
      width: '20px',
      height: '20px',
    });
    await expect(specifiedBorderWidth(next)).toBe('1.5px');
    await expect(stepGlyphViewBox(next)).toBe('0 0 30 30');
    await expect(canvas.getByRole('link', { name: '1' })).toHaveAttribute('data-route', '/items');
  },
};
