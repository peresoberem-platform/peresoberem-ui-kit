import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Filter, FilterClear, type FilterItem } from '../index';

const meta: Meta<typeof FilterClear> = {
  title: 'Components/FilterClear',
  component: FilterClear,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
};

export default meta;
type Story = StoryObj<typeof FilterClear>;

export const Default: Story = {
  args: {
    label: 'Очистить',
  },
};

const categoryItems: FilterItem[] = [
  { id: 'subjects',    label: 'Субъекты' },
  { id: 'after',       label: 'Последствия' },
  { id: 'departments', label: 'Ведомства' },
];

export const WithFilter: Story = {
  render: () => {
    const [value, setValue] = useState<string[]>(['subjects', 'after']);
    const hasSel = value.length > 0;
    return (
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <Filter label="Категория" items={categoryItems} value={value} onChange={setValue} />
        {hasSel && <FilterClear label="Очистить" onClick={() => setValue([])} />}
      </div>
    );
  },
};
