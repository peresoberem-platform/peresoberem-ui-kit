import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { CloseCircleButton, type CloseCircleButtonVariant } from '../components/CloseCircleButton';

const variants: CloseCircleButtonVariant[] = ['default', 'touched'];

const meta = {
  title: 'Components/CloseCircleButton',
  component: CloseCircleButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof CloseCircleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'default',
  },
};

export const Default: Story = {
  args: { variant: 'default' },
};

export const Touched: Story = {
  args: { variant: 'touched' },
};

export const Both: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <CloseCircleButton variant="default" onClick={fn()} />
      <CloseCircleButton variant="touched" onClick={fn()} />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    variant: 'default',
    disabled: true,
  },
};
