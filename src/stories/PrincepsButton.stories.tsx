import type { Meta, StoryObj } from '@storybook/react-vite';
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
      options: ['xl', 'l', 'm', 's'],
    },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Опубликовать проблему',
    variant: 'main',
    size: 'xl',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof PrincepsButton>;

export const MainL: Story = {};

export const MainDisabled: Story = { args: { disabled: true } };

export const AttrS: Story = {
  args: { variant: 'attr', children: 'Добавить атрибуты', size: 'm' },
};

export const SolutionS: Story = {
  args: { variant: 'solution', children: 'Добавить решение', size: 'm' },
};

export const HalfXS: Story = {
  args: { variant: 'half', children: 'Прислать', size: 's' },
};

export const HalfDisabled: Story = {
  args: { variant: 'half', children: 'Прислать', size: 's', disabled: true },
};
