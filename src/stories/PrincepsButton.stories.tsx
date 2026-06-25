import type { Meta, StoryObj } from '@storybook/react';
import { PrincepsButton } from '../components';

const meta: Meta<typeof PrincepsButton> = {
  title: 'Buttons/PrincepsButton',
  component: PrincepsButton,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['main', 'attr', 'solution', 'half'],
    },
    size: {
      control: 'radio',
      options: ['40x24', '35x18', '30x15', '25x12'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Опубликовать проблему',
    variant: 'main',
    size: '40x24',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof PrincepsButton>;

export const MainL: Story = {};

export const MainDisabled: Story = { args: { disabled: true } };

export const AttrS: Story = {
  args: { variant: 'attr', children: 'Добавить атрибуты', size: '30x15' },
};

export const SolutionS: Story = {
  args: { variant: 'solution', children: 'Добавить решение', size: '30x15' },
};

export const HalfXS: Story = {
  args: { variant: 'half', children: 'Прислать', size: '25x12' },
};

export const HalfDisabled: Story = {
  args: { variant: 'half', children: 'Прислать', size: '25x12', disabled: true },
};
