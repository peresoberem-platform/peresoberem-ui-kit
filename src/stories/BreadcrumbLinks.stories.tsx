import type { Meta, StoryObj } from '@storybook/react-vite';

import { BreadcrumbLinks } from '../index';

const meta = {
  title: 'Navigation/BreadcrumbLinks',
  component: BreadcrumbLinks,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
} satisfies Meta<typeof BreadcrumbLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

const figmaItems = [
  { id: 'sphere', label: 'Сфера', href: '#' },
  { id: 'problem', label: 'Название проблемы', href: '#' },
  { id: 'solution', label: 'Название решения', href: '#' },
  { id: 'type', label: 'Тип характеристики', href: '#' },
  { id: 'name', label: 'Название характеристики' },
];

export const Playground: Story = {
  args: {
    items: figmaItems,
  },
};

export const FigmaNode: Story = {
  args: {
    items: figmaItems,
  },
};

export const LongLabels: Story = {
  args: {
    items: [
      { id: '1', label: 'Очень длинное название сферы, которое не влезает', href: '#' },
      { id: '2', label: 'Очень длинное название проблемы, которое не влезает', href: '#' },
      { id: '3', label: 'Очень длинное название решения, которое не влезает', href: '#' },
      { id: '4', label: 'Тип характеристики с длинным названием', href: '#' },
      { id: '5', label: 'Название характеристики с длинным названием' },
    ],
  },
};
