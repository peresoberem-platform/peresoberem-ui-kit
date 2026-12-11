import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';
import { ProfileCategoryButton } from '../index';

const meta: Meta<typeof ProfileCategoryButton> = {
  title: 'Buttons/ProfileCategoryButton',
  component: ProfileCategoryButton,
  tags: ['deprecated'],
  argTypes: {
    variant: {
      control: 'radio',
      options: ['active', 'inactive', 'locked'],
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
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Последствия' }));
  },
};

export const InactiveHover: Story = {
  args: { variant: 'inactive' },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Последствия' }));
  },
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
      <ProfileCategoryButton label="Безопасность" variant="locked" />
    </div>
  ),
};
