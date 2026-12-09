import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProfileActionIcon } from '../components';

const meta = {
  title: 'IconButtons/ProfileActionIcon',
  component: ProfileActionIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'inline-radio', options: ['profile', 'logOut'] },
    variant: { control: 'inline-radio', options: ['base', 'inactive'] },
  },
} satisfies Meta<typeof ProfileActionIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'profile',
    variant: 'base',
  },
};

export const AllStates: Story = {
  args: {
    icon: 'profile',
    variant: 'base',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 12 }}>
      <ProfileActionIcon icon="profile" variant="base" />
      <ProfileActionIcon icon="logOut" variant="base" />
      <ProfileActionIcon icon="profile" variant="inactive" />
      <ProfileActionIcon icon="logOut" variant="inactive" />
    </div>
  ),
};
