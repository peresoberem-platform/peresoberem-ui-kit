import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components';

const meta: Meta<typeof Button> = {
  title: 'Buttons/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['main', 'light', 'white', 'black', 'grey', 'emerald'],
    },
    size: {
      control: 'radio',
      options: ['xl', 'l', 'm', 's'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Кнопка',
    variant: 'main',
    size: 'xl',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Main: Story = {};

export const Light: Story = { args: { variant: 'light' } };
export const White: Story = { args: { variant: 'white' } };
export const Black: Story = { args: { variant: 'black' } };
export const Grey: Story = { args: { variant: 'grey' } };
export const Emerald: Story = { args: { variant: 'emerald' } };

export const Disabled: Story = { args: { disabled: true } };
