import type { Meta, StoryObj } from '@storybook/react';
import { ProfileCategoryButton } from '../components/ProfileCategoryButton';

const meta: Meta<typeof ProfileCategoryButton> = {
  title: 'UI/ProfileCategoryButton',
  component: ProfileCategoryButton,
  argTypes: {
    state: {
      control: 'radio',
      options: ['active', 'inactive', 'hover', 'inactiveHover', 'locked'],
    },
  },
  args: {
    label: 'Последствия',
    state: 'active',
  },
};

export default meta;

type Story = StoryObj<typeof ProfileCategoryButton>;

export const Active: Story = {};

export const Inactive: Story = {
  args: { state: 'inactive' },
};

export const Hover: Story = {
  args: { state: 'hover' },
};

export const InactiveHover: Story = {
  args: { state: 'inactiveHover' },
};

export const Locked: Story = {
  args: { state: 'locked' },
};

export const RowExample: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <ProfileCategoryButton label="Избранное" state="active" />
      <ProfileCategoryButton label="Достижения" state="inactive" />
      <ProfileCategoryButton label="Мои публикации" state="hover" />
      <ProfileCategoryButton label="Уведомления" state="inactiveHover" />
      <ProfileCategoryButton label="Безопасность" state="locked" />
    </div>
  ),
};
