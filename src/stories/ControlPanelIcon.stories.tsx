import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlPanelIcon, type ControlPanelIconName } from '../components/ControlPanelIcon';

const iconNames: ControlPanelIconName[] = [
  'tipsOn',
  'tipsOff',
  'online',
  'offline',
  'instruction',
];
const states = ['base', 'disactive'] as const;

const meta = {
  title: 'Components/ControlPanelIcon',
  component: ControlPanelIcon,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'select', options: iconNames },
    state: { control: 'select', options: states },
    tone: { control: 'select', options: ['default', 'inactive'] },
  },
} satisfies Meta<typeof ControlPanelIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    name: 'tipsOn',
    state: 'base',
    tone: 'default',
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, max-content)', gap: 12 }}>
      {iconNames.flatMap((name) =>
        states.map((state) => <ControlPanelIcon key={`${name}-${state}`} name={name} state={state} />),
      )}
    </div>
  ),
};
