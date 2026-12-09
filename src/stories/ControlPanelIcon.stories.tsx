import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlPanelIcon, type ControlPanelIconName } from '../components';

const iconNames: ControlPanelIconName[] = [
  'tipsOn',
  'tipsOff',
  'online',
  'offline',
  'instruction',
];
const variants = ['base', 'inactive'] as const;

const meta = {
  title: 'IconButtons/ControlPanelIcon',
  component: ControlPanelIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'select', options: iconNames },
    variant: { control: 'select', options: variants },
    tone: { control: 'select', options: ['default', 'inactive'] },
  },
} satisfies Meta<typeof ControlPanelIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    icon: 'tipsOn',
    variant: 'base',
    tone: 'default',
  },
};

export const AllStates: Story = {
  args: {
    icon: 'tipsOn',
    variant: 'base',
    tone: 'default',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 12 }}>
      {iconNames.flatMap((icon) =>
        variants.map((variant) => <ControlPanelIcon key={`${icon}-${variant}`} icon={icon} variant={variant} />),
      )}
    </div>
  ),
};
