import type { Meta, StoryObj } from '@storybook/react';
import { PrincepsButton } from '../components/PrincepsButton';

const meta: Meta<typeof PrincepsButton> = {
  title: 'UI/PrincepsButton',
  component: PrincepsButton,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['main', 'attr', 'solution', 'half'],
    },
    state: {
      control: 'radio',
      options: ['base', 'hover', 'locked'],
    },
    size: {
      control: 'radio',
      options: ['40x24', '35x18', '30x15', '25x12'],
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    label: 'Опубликовать проблему',
    variant: 'main',
    state: 'base',
    size: '40x24',
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<typeof PrincepsButton>;

export const MainBase40: Story = {};

export const MainHover40: Story = {
  args: { state: 'hover' },
};

export const MainLocked40: Story = {
  args: { state: 'locked' },
};

export const AttrBase30: Story = {
  args: {
    variant: 'attr',
    label: 'Добавить атрибуты',
    size: '30x15',
  },
};

export const SolutionHover30: Story = {
  args: {
    variant: 'solution',
    label: 'Добавить решение',
    size: '30x15',
    state: 'hover',
  },
};

export const HalfBase25: Story = {
  args: {
    variant: 'half',
    label: 'Прислать',
    size: '25x12',
  },
};

export const HalfLocked25: Story = {
  args: {
    variant: 'half',
    label: 'Прислать',
    size: '25x12',
    state: 'locked',
  },
};
