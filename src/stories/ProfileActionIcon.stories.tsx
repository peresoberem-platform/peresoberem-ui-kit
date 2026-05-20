import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProfileActionIcon } from '../components/ProfileActionIcon';

const meta = {
  title: 'Components/ProfileActionIcon',
  component: ProfileActionIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'inline-radio', options: ['profile', 'logOut'] },
    state: { control: 'inline-radio', options: ['base', 'disactive'] },
  },
} satisfies Meta<typeof ProfileActionIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    name: 'profile',
    state: 'base',
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 12 }}>
      <ProfileActionIcon name="profile" state="base" />
      <ProfileActionIcon name="logOut" state="base" />
      <ProfileActionIcon name="profile" state="disactive" />
      <ProfileActionIcon name="logOut" state="disactive" />
    </div>
  ),
};
