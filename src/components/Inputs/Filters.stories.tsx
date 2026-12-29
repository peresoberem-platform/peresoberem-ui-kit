import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen } from 'storybook/test';

import { Filters, type FiltersValue } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Filters,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'value — словарь имя группы к массиву id, отсутствующий ключ значит пустой выбор. defaultValue задаёт старт, когда value не передан. onValueChange получает весь словарь после выбора, снятия и очистки. collapse по умолчанию выключен; при true и ширине меньше 768px бейджи группы сменяются одним чёрным бейджем с числом. Filters.Group: name — ключ в словаре, label — подпись на кнопке, multiple по умолчанию true и при false держит не больше одного id. Filters.Item: value — id пункта, children — его подпись в списке и в бейдже. Filters.Clear видна, только когда выбран хотя бы один пункт, и сбрасывает все группы; children — текст кнопки.',
      },
    },
  },
} satisfies Meta<typeof Filters>;

export default meta;

type Story = StoryObj<typeof meta>;

const onValueChange = fn();

export const Empty: Story = {
  args: { value: { mode: [] }, onValueChange },
  render: (args) => (
    <Filters {...args}>
      <Filters.Group name="mode" label="Все типы">
        <Filters.Item value="online">Онлайн</Filters.Item>
        <Filters.Item value="offline">Офлайн</Filters.Item>
      </Filters.Group>
      <Filters.Clear>Очистить</Filters.Clear>
    </Filters>
  ),
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Все типы' })).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Очистить' })).toBeNull();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const OneSelection: Story = {
  args: { value: { mode: ['online'] }, onValueChange },
  render: (args) => (
    <Filters {...args}>
      <Filters.Group name="mode" label="Все типы">
        <Filters.Item value="online">Онлайн</Filters.Item>
        <Filters.Item value="offline">Офлайн</Filters.Item>
      </Filters.Group>
      <Filters.Clear>Очистить</Filters.Clear>
    </Filters>
  ),
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Все типы Онлайн' })).toBeVisible();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const MultipleSelections: Story = {
  args: {
    value: { category: ['subjects', 'after', 'rules'] },
    onValueChange,
  },
  render: (args) => (
    <Filters {...args}>
      <Filters.Group name="category" label="Категория">
        <Filters.Item value="subjects">Субъекты</Filters.Item>
        <Filters.Item value="after">Последствия</Filters.Item>
        <Filters.Item value="rules">Правила</Filters.Item>
      </Filters.Group>
      <Filters.Clear>Очистить</Filters.Clear>
    </Filters>
  ),
  play: async ({ args, canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Категория Субъекты Последствия Правила' });
    await expect(trigger).toBeVisible();
    const gap = getComputedStyle(trigger.querySelector('span.inline-flex')!).columnGap;
    await expect(gap).toBe('2px');
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const SingleSelection: Story = {
  args: { onValueChange },
  render: (args) => {
    const [value, setValue] = useState<FiltersValue>({ mode: ['online'] });
    return (
      <Filters
        {...args}
        value={value}
        onValueChange={(next) => {
          args.onValueChange?.(next);
          setValue(next);
        }}
      >
        <Filters.Group name="mode" label="Все типы" multiple={false}>
          <Filters.Item value="online">Онлайн</Filters.Item>
          <Filters.Item value="offline">Офлайн</Filters.Item>
        </Filters.Group>
      </Filters>
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Все типы Онлайн' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Офлайн' }));
    await expect(screen.getByRole('listbox')).toBeVisible();
    await expect(canvas.getByRole('combobox', { name: 'Все типы Офлайн' })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledWith({ mode: ['offline'] });
  },
};

export const Collapsed: Story = {
  args: { collapse: true, value: { category: ['subjects', 'rules'] }, onValueChange },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  render: (args) => (
    <Filters {...args}>
      <Filters.Group name="category" label="Категория">
        <Filters.Item value="subjects">Субъекты</Filters.Item>
        <Filters.Item value="rules">Правила</Filters.Item>
      </Filters.Group>
    </Filters>
  ),
  play: async ({ args, canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Категория 2' })).toBeVisible();
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const TwoGroups: Story = {
  args: { onValueChange },
  render: (args) => {
    const [value, setValue] = useState<FiltersValue>({ mode: [], category: [] });
    return (
      <Filters
        {...args}
        value={value}
        onValueChange={(next) => {
          args.onValueChange?.(next);
          setValue(next);
        }}
      >
        <Filters.Group name="mode" label="Все типы">
          <Filters.Item value="online">Онлайн</Filters.Item>
          <Filters.Item value="offline">Офлайн</Filters.Item>
        </Filters.Group>
        <Filters.Group name="category" label="Категория">
          <Filters.Item value="subjects">Субъекты</Filters.Item>
          <Filters.Item value="after">Последствия</Filters.Item>
          <Filters.Item value="rules">Правила</Filters.Item>
        </Filters.Group>
        <Filters.Clear>Очистить</Filters.Clear>
      </Filters>
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Категория' }));
    const rules = await screen.findByRole('option', { name: 'Правила' });
    await userEvent.click(rules);
    await expect(rules).toHaveAttribute('aria-selected', 'true');
    await expect(screen.getByRole('listbox')).toBeVisible();
    await expect(canvas.getByRole('combobox', { name: 'Категория Правила' })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledWith({ mode: [], category: ['rules'] });

    await userEvent.click(canvas.getByRole('button', { name: 'Очистить' }));
    await expect(canvas.queryByRole('button', { name: 'Очистить' })).toBeNull();
    await expect(args.onValueChange).toHaveBeenCalledWith({ mode: [], category: [] });
  },
};

export const OpenBelow: Story = {
  args: { value: { mode: [] }, onValueChange },
  render: (args) => (
    <Filters {...args}>
      <Filters.Group name="mode" label="Все типы">
        <Filters.Item value="online">Онлайн</Filters.Item>
        <Filters.Item value="offline">Офлайн</Filters.Item>
      </Filters.Group>
    </Filters>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Все типы' });
    await userEvent.click(trigger);
    const list = await screen.findByRole('listbox');
    await expect(list).toBeVisible();
    await expect(trigger).toBeVisible();
    const triggerBox = trigger.getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    await expect(listBox.top).toBeGreaterThanOrEqual(triggerBox.bottom);
    await expect(listBox.top - triggerBox.bottom).toBe(4);
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
};

export const OverRelative: Story = {
  args: { onValueChange },
  render: (args) => {
    const [value, setValue] = useState<FiltersValue>({ mode: [] });
    return (
      <div>
        <Filters
          {...args}
          value={value}
          onValueChange={(next) => {
            args.onValueChange?.(next);
            setValue(next);
          }}
        >
          <Filters.Group name="mode" label="Все типы">
            <Filters.Item value="online">Онлайн</Filters.Item>
            <Filters.Item value="offline">Офлайн</Filters.Item>
          </Filters.Group>
        </Filters>
        <div className="relative mt-2 h-20 bg-general-yellow p-2">Соседний блок</div>
      </div>
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Все типы' }));
    const online = await screen.findByRole('option', { name: 'Онлайн' });
    await expect(online).toBeVisible();
    const box = online.getBoundingClientRect();
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    await expect(online.contains(hit) || hit === online).toBe(true);
    await userEvent.click(online);
    await expect(online).toHaveAttribute('aria-selected', 'true');
    await expect(args.onValueChange).toHaveBeenCalledWith({ mode: ['online'] });
  },
};
