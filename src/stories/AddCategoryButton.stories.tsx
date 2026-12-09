import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import {
  AddCategoryButton,
  ADD_CATEGORY_TYPES,
  type AddCategoryButtonSize,
  type AddCategoryButtonVariant,
  type AddCategoryType,
} from '../index';

const categories: AddCategoryType[] = ADD_CATEGORY_TYPES;
const sizes: AddCategoryButtonSize[] = ['s', 'm', 'l'];
const variants: AddCategoryButtonVariant[] = ['filled', 'outlined'];

const meta = {
  title: 'Buttons/AddCategoryButton',
  component: AddCategoryButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    category: { control: 'select', options: [...ADD_CATEGORY_TYPES] },
    size: { control: 'select', options: sizes },
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof AddCategoryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    category: 'subjects',
    size: 'm',
    variant: 'filled',
  },
};

export const AllCategoriesAndSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {sizes.map((sz) => (
        <div key={sz} style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ width: 64, fontSize: 11, color: '#666', flexShrink: 0 }}>{sz}</span>
          {categories.map((cat) => (
            <AddCategoryButton key={`${sz}-${cat}`} category={cat} size={sz} onClick={fn()} />
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const OutlinedByCategory: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 16,
        alignItems: 'center',
      }}
    >
      {categories.map((cat) => (
        <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <AddCategoryButton category={cat} size="m" variant="outlined" onClick={fn()} />
          <span style={{ fontSize: 12, color: '#444' }}>{cat}</span>
        </div>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Disabled: Story = {
  args: {
    category: 'subjects',
    size: 'l',
    disabled: true,
  },
};
