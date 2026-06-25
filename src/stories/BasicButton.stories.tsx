import type { Meta, StoryObj } from '@storybook/react';
import { BasicButton } from '../components';

const meta: Meta<typeof BasicButton> = {
  title: 'Buttons/BasicButton',
  component: BasicButton,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['main', 'light', 'white', 'black', 'grey'],
    },
    size: {
      control: 'radio',
      options: ['40x18', '30x18', '30x15', '25x15'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Кнопка',
    variant: 'main',
    size: '40x18',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof BasicButton>;

export const Main: Story = {};

export const Light: Story = { args: { variant: 'light' } };
export const White: Story = { args: { variant: 'white' } };
export const Black: Story = { args: { variant: 'black' } };
export const Grey: Story = { args: { variant: 'grey' } };

export const Disabled: Story = { args: { disabled: true } };
