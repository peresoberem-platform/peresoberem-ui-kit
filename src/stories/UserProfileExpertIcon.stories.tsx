import type { Meta, StoryObj } from '@storybook/react-vite';

import { UserProfileExpertIcon } from '../components/UserProfileExpertIcon';

const meta = {
  title: 'Components/UserProfileExpertIcon',
  component: UserProfileExpertIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'anotherColor'] },
  },
} satisfies Meta<typeof UserProfileExpertIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'default',
  },
};

export const BothVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <UserProfileExpertIcon variant="default" />
      <UserProfileExpertIcon variant="anotherColor" />
    </div>
  ),
};
