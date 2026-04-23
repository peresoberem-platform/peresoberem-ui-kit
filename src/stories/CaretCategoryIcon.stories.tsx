import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  CaretCategoryIcon,
  CARET_CATEGORY_TYPES,
  type CaretCategory,
  type CaretDirection,
} from '../components/CaretCategoryIcon';

const directions: CaretDirection[] = ['down', 'up', 'left', 'right'];

const meta = {
  title: 'Components/CaretCategoryIcon',
  component: CaretCategoryIcon,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    category: { control: 'select', options: CARET_CATEGORY_TYPES },
    direction: { control: 'select', options: directions },
    variant: { control: 'select', options: ['plain', 'circle'] },
  },
} satisfies Meta<typeof CaretCategoryIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    direction: 'down',
    category: 'subjects',
    variant: 'plain',
    'aria-label': 'Раскрыть раздел',
  },
};

export const PlainAllDirections: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {directions.map((d) => (
        <CaretCategoryIcon key={d} direction={d} category="after" variant="plain" aria-label={d} />
      ))}
    </div>
  ),
};

export const PlainAllCategories: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
        gap: 12,
        alignItems: 'center',
      }}
    >
      {CARET_CATEGORY_TYPES.map((c) => (
        <div key={c} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <CaretCategoryIcon category={c} variant="plain" direction="down" aria-label={c} />
          <span style={{ fontSize: 11 }}>{c}</span>
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const CircleAllCategories: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      {CARET_CATEGORY_TYPES.map((c) => (
        <CaretCategoryIcon key={c} category={c} variant="circle" direction="down" aria-label={c} />
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};
