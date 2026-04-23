import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { VisibilityCircleButton } from '../components/VisibilityCircleButton';

const meta = {
  title: 'Components/VisibilityCircleButton',
  component: VisibilityCircleButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: fn() },
  argTypes: {
    visible: { control: 'boolean' },
  },
} satisfies Meta<typeof VisibilityCircleButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visible: Story = {
  args: {
    visible: true,
  },
};

export const Hidden: Story = {
  args: {
    visible: false,
  },
};

export const Both: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <VisibilityCircleButton visible onClick={fn()} />
      <VisibilityCircleButton visible={false} onClick={fn()} />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    visible: true,
    disabled: true,
  },
};
