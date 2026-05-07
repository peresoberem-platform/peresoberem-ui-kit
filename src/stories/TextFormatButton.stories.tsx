import type { Meta, StoryObj } from '@storybook/react-vite';

import { TextFormatButton, type TextFormatButtonIcon } from '../components/TextFormatButton';

const icons: TextFormatButtonIcon[] = ['title', 'bold', 'italic', 'bullet', 'link', 'numbered'];

const meta = {
  title: 'Components/TextFormatButton',
  component: TextFormatButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'select', options: icons },
    state: { control: 'select', options: ['default', 'inactive', 'active'] },
  },
} satisfies Meta<typeof TextFormatButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'bold',
    state: 'default',
  },
};

export const AllButtons: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: 12, alignItems: 'center' }}>
      {icons.map((icon) => (
        <TextFormatButton key={`${icon}-default`} icon={icon} state="default" />
      ))}
      {icons.map((icon) => (
        <TextFormatButton key={`${icon}-inactive`} icon={icon} state="inactive" />
      ))}
      {icons.map((icon) => (
        <TextFormatButton key={`${icon}-active`} icon={icon} state="active" />
      ))}
    </div>
  ),
};
