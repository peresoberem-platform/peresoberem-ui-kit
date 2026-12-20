import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

import { Filters, type FiltersValue } from '../../index';

const meta = {
  component: Filters,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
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
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Все типы' })).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Очистить' })).toBeNull();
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
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Все типы Онлайн' })).toBeVisible();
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
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('combobox', { name: 'Категория Субъекты Последствия Правила' });
    await expect(trigger).toBeVisible();
    const gap = getComputedStyle(trigger.querySelector('span.inline-flex')!).columnGap;
    await expect(gap).toBe('2px');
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
    await userEvent.click(await canvas.findByRole('option', { name: 'Офлайн' }));
    await expect(canvas.getByRole('listbox')).toBeVisible();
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
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Категория 2' })).toBeVisible();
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
    const rules = await canvas.findByRole('option', { name: 'Правила' });
    await userEvent.click(rules);
    await expect(rules).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('listbox')).toBeVisible();
    await expect(canvas.getByRole('combobox', { name: 'Категория Правила' })).toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledWith({ mode: [], category: ['rules'] });

    await userEvent.click(canvas.getByRole('button', { name: 'Очистить' }));
    await expect(canvas.queryByRole('button', { name: 'Очистить' })).toBeNull();
    await expect(args.onValueChange).toHaveBeenCalledWith({ mode: [], category: [] });
  },
};
