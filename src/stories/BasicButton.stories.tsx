import type { Meta, StoryObj } from '@storybook/react';
import { BasicButton } from '../components/BasicButton';

const meta: Meta<typeof BasicButton> = {
  title: 'UI/BasicButton',
  component: BasicButton,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['main', 'light', 'white', 'black', 'grey', 'locked'],
    },
    state: {
      control: 'radio',
      options: ['base', 'hover'],
    },
    size: {
      control: 'radio',
      options: ['40x18', '30x18', '30x15', '25x15'],
    },
    disabled: {
      control: 'boolean',
    },
  },
  args: {
    label: 'Кнопка',
    variant: 'main',
    state: 'base',
    size: '40x18',
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<typeof BasicButton>;

export const MainBase: Story = {};

export const MainHover: Story = {
  args: {
    state: 'hover',
  },
};

export const Locked: Story = {
  args: {
    variant: 'locked',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

