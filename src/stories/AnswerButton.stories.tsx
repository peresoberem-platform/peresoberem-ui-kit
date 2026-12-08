import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnswerButton } from '../components';

const meta: Meta<typeof AnswerButton> = {
  title: 'Buttons/AnswerButton',
  component: AnswerButton,
  argTypes: {
    background: { control: 'radio', options: ['white', 'color'] },
    variant: { control: 'radio', options: ['ok', 'no', 'skip', 'all'] },
    size: { control: 'radio', options: ['l', 'm', 's'] },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'ДА',
    background: 'white',
    variant: 'ok',
    size: 'l',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof AnswerButton>;

export const OkWhite: Story = {};
export const NoWhite: Story = { args: { children: 'НЕТ', variant: 'no' } };
export const SkipWhite: Story = { args: { children: 'ПРОЙТИ', variant: 'skip' } };
export const SkipSmall: Story = { args: { children: 'ПРОЙТИ', variant: 'skip', size: 's' } };

export const OkColor: Story = { args: { background: 'color' } };
export const NoColor: Story = { args: { children: 'НЕТ', variant: 'no', background: 'color' } };
export const SkipColor: Story = { args: { children: 'ПРОЙТИ', variant: 'skip', background: 'color' } };

export const Disabled: Story = { args: { disabled: true } };
