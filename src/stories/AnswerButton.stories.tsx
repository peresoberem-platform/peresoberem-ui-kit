import type { Meta, StoryObj } from '@storybook/react';
import { AnswerButton } from '../components/AnswerButton';

const meta: Meta<typeof AnswerButton> = {
  title: 'UI/AnswerButton',
  component: AnswerButton,
  argTypes: {
    background: {
      control: 'radio',
      options: ['white', 'color'],
    },
    size: {
      control: 'radio',
      options: ['big', 'medium', 'small'],
    },
    state: {
      control: 'radio',
      options: ['base', 'hover', 'locked'],
    },
    variant: {
      control: 'radio',
      options: ['ok', 'no', 'skip', 'all'],
    },
  },
  args: {
    label: 'ДА',
    background: 'white',
    state: 'base',
    variant: 'ok',
    size: 'big',
  },
};

export default meta;

type Story = StoryObj<typeof AnswerButton>;

export const OkWhiteBase: Story = {};

export const OkWhiteHover: Story = {
  args: {
    state: 'hover',
  },
};

export const NoWhiteBase: Story = {
  args: {
    label: 'НЕТ',
    variant: 'no',
  },
};

export const SkipWhiteBase: Story = {
  args: {
    label: 'ПРОЙТИ',
    variant: 'skip',
  },
};

export const SmallSkipWhite: Story = {
  args: {
    label: 'ПРОЙТИ',
    variant: 'skip',
    size: 'small',
  },
};

export const OkColorHover: Story = {
  args: {
    background: 'color',
    state: 'hover',
  },
};

export const NoColorBase: Story = {
  args: {
    label: 'НЕТ',
    variant: 'no',
    background: 'color',
  },
};

export const SkipColorBase: Story = {
  args: {
    label: 'ПРОЙТИ',
    variant: 'skip',
    background: 'color',
  },
};

