import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import {
  PlusCategoryButton,
  PLUS_CATEGORY_TYPES,
  type PlusCategoryButtonSize,
  type PlusCategoryButtonVariant,
  type PlusCategoryTypeInput,
} from '../components/PlusCategoryButton';

const categories: PlusCategoryTypeInput[] = PLUS_CATEGORY_TYPES;
const sizes: PlusCategoryButtonSize[] = ['small', 'medium', 'super'];
const variants: PlusCategoryButtonVariant[] = ['filled', 'outlined'];

const meta = {
  title: 'Components/PlusCategoryButton',
  component: PlusCategoryButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    category: { control: 'select', options: [...PLUS_CATEGORY_TYPES, 'afterRisk'] },
    size: { control: 'select', options: sizes },
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof PlusCategoryButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    category: 'subjects',
    size: 'medium',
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
            <PlusCategoryButton key={`${sz}-${cat}`} category={cat} size={sz} onClick={fn()} />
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
          <PlusCategoryButton category={cat} size="medium" variant="outlined" onClick={fn()} />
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
    size: 'super',
    disabled: true,
  },
};
