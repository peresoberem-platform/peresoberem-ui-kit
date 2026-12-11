import { useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Filter, type FilterItem } from '../index';

const meta: Meta<typeof Filter> = {
  title: 'Components/Filter',
  component: Filter,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
};

export default meta;
type Story = StoryObj<typeof Filter>;

const modeItems: FilterItem[] = [
  { id: 'online',  label: 'Онлайн' },
  { id: 'offline', label: 'Офлайн' },
];

const categoryItems: FilterItem[] = [
  { id: 'subjects',    label: 'Субъекты' },
  { id: 'after',       label: 'Последствия' },
  { id: 'departments', label: 'Ведомства' },
  { id: 'rules',       label: 'Правила' },
];

const InteractiveRender = (args: React.ComponentProps<typeof Filter>) => {
  const [{ value }, updateArgs] = useArgs<{ value: string[] }>();
  return (
    <Filter
      {...args}
      value={value ?? []}
      onChange={(ids) => updateArgs({ value: ids })}
    />
  );
};

export const Default: Story = {
  args: { label: 'Все типы', items: modeItems, value: [] },
  render: InteractiveRender,
};

export const WithOneSelection: Story = {
  args: { label: 'Все типы', items: modeItems, value: ['online'] },
  render: InteractiveRender,
};

export const WithMultipleSelections: Story = {
  args: { label: 'Категория', items: categoryItems, value: ['subjects', 'after', 'rules'] },
  render: InteractiveRender,
};

export const TwoFilters: Story = {
  render: () => {
    const [modes, setModes] = useState<string[]>([]);
    const [cats, setCats] = useState<string[]>([]);
    return (
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <Filter label="Все типы"  items={modeItems}     value={modes} onChange={setModes} />
        <Filter label="Категория" items={categoryItems} value={cats}  onChange={setCats} />
      </div>
    );
  },
};
