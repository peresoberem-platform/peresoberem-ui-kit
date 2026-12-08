import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProfileCategoryButton } from '../components';

const meta: Meta<typeof ProfileCategoryButton> = {
  title: 'Buttons/ProfileCategoryButton',
  component: ProfileCategoryButton,
  argTypes: {
    variant: {
      control: 'radio',
      options: ['active', 'inactive', 'hover', 'inactiveHover', 'locked'],
    },
  },
  args: {
    label: 'Последствия',
    variant: 'active',
  },
};

export default meta;

type Story = StoryObj<typeof ProfileCategoryButton>;

export const Active: Story = {};

export const Inactive: Story = {
  args: { variant: 'inactive' },
};

export const Hover: Story = {
  args: { variant: 'hover' },
};

export const InactiveHover: Story = {
  args: { variant: 'inactiveHover' },
};

export const Locked: Story = {
  args: { variant: 'locked' },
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
      <ProfileCategoryButton label="Избранное" variant="active" />
      <ProfileCategoryButton label="Достижения" variant="inactive" />
      <ProfileCategoryButton label="Мои публикации" variant="hover" />
      <ProfileCategoryButton label="Уведомления" variant="inactiveHover" />
      <ProfileCategoryButton label="Безопасность" variant="locked" />
    </div>
  ),
};
