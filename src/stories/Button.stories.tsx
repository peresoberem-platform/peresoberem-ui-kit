import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../index';

const meta: Meta<typeof Button> = {
  title: 'Buttons/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['main', 'light', 'white', 'black', 'grey', 'emerald', 'attr', 'solution'],
    },
    size: {
      control: 'radio',
      options: ['xl', 'l', 'm', 's'],
    },
    width: {
      control: 'radio',
      options: [undefined, 'full', 'half'],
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

export const ActionMain: Story = {
  args: { children: 'Опубликовать проблему', width: 'full' },
};

export const ActionDisabled: Story = {
  args: { children: 'Опубликовать проблему', width: 'full', disabled: true },
};

export const Attr: Story = {
  args: { variant: 'attr', children: 'Добавить атрибуты', size: 'm' },
};

export const Solution: Story = {
  args: { variant: 'solution', children: 'Добавить решение', size: 'm' },
};

export const Half: Story = {
  args: { width: 'half', children: 'Прислать', size: 's' },
};

export const HalfDisabled: Story = {
  args: { width: 'half', children: 'Прислать', size: 's', disabled: true },
};
