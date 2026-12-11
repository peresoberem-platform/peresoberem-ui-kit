import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';

import { CATEGORY_MARK_CATEGORIES, CategoryMark } from '../index';

const meta = {
  title: 'IconButtons/CategoryMark',
  component: CategoryMark,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'full'] },
    category: {
      control: 'select',
      options: CATEGORY_MARK_CATEGORIES,
    },
    variant: {
      control: 'select',
      options: ['active', 'canceled', 'empty'],
    },
  },
} satisfies Meta<typeof CategoryMark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    size: 'full',
    variant: 'active',
    category: 'problem',
    text: 'Все сферы',
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <CategoryMark size="full" variant="active" text="Все сферы" />
        <CategoryMark size="full" disabled text="Все сферы" />
        <CategoryMark size="full" variant="canceled" text="Субъекты" />
        <CategoryMark size="full" variant="empty" text="Субъекты" />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <CategoryMark size="small" variant="active" />
        <CategoryMark size="small" disabled />
        <CategoryMark size="small" variant="canceled" />
        <CategoryMark size="small" variant="empty" />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <CategoryMark size="small" variant="active" category="problem" />
        <CategoryMark size="small" variant="active" category="subjects" />
        <CategoryMark size="small" variant="active" category="rules" />
        <CategoryMark size="small" variant="active" category="opposite" />
        <CategoryMark size="small" variant="active" category="result" />
      </div>
    </div>
  ),
};

export const Hover: Story = {
  args: { size: 'full', variant: 'active', text: 'Все сферы' },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByText('Все сферы'));
  },
};

export const InactiveHover: Story = {
  args: { size: 'full', disabled: true, text: 'Субъекты' },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByText('Субъекты'));
  },
};
