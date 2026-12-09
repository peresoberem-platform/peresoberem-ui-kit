import type { Meta, StoryObj } from '@storybook/react-vite';

import { UserProfileActionButton, type UserProfileActionButtonIcon } from '../components';

const icons: UserProfileActionButtonIcon[] = ['settings', 'profile', 'filters'];
const variants = ['yellow', 'hover', 'touched', 'disabled'] as const;

const meta = {
  title: 'IconButtons/UserProfileActionButton',
  component: UserProfileActionButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'select', options: icons },
    variant: { control: 'select', options: variants },
  },
} satisfies Meta<typeof UserProfileActionButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'settings',
    variant: 'yellow',
  },
};

export const AllStates: Story = {
  args: {
    icon: 'settings',
    variant: 'yellow',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 12 }}>
      {icons.flatMap((icon) =>
        variants.map((variant) => (
          <UserProfileActionButton key={`${icon}-${variant}`} icon={icon} variant={variant} aria-label={`${icon}-${variant}`} />
        )),
      )}
    </div>
  ),
};
