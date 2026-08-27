import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlPanelSphere } from '../components';
import { CONTROL_PANEL_SPHERE_TYPES } from '../components/icon-buttons/ControlPanelSphere';

const meta = {
  title: 'IconButtons/ControlPanelSphere',
  component: ControlPanelSphere,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'full'] },
    category: {
      control: 'select',
      options: CONTROL_PANEL_SPHERE_TYPES,
    },
    variant: {
      control: 'select',
      options: ['active', 'hover', 'inactive', 'inactiveHover', 'canceled', 'empty'],
    },
  },
} satisfies Meta<typeof ControlPanelSphere>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    size: 'full',
    variant: 'active',
    category: 'problem',
    text: 'Все сферы',
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <ControlPanelSphere size="full" variant="active" text="Все сферы" />
        <ControlPanelSphere size="full" variant="hover" text="Все сферы" />
        <ControlPanelSphere size="full" variant="inactive" text="Все сферы" />
        <ControlPanelSphere size="full" variant="inactiveHover" text="Субъекты" />
        <ControlPanelSphere size="full" variant="canceled" text="Субъекты" />
        <ControlPanelSphere size="full" variant="empty" text="Субъекты" />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <ControlPanelSphere size="small" variant="active" />
        <ControlPanelSphere size="small" variant="hover" />
        <ControlPanelSphere size="small" variant="inactive" />
        <ControlPanelSphere size="small" variant="inactiveHover" />
        <ControlPanelSphere size="small" variant="canceled" />
        <ControlPanelSphere size="small" variant="empty" />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <ControlPanelSphere size="small" variant="active" category="problem" />
        <ControlPanelSphere size="small" variant="active" category="subjects" />
        <ControlPanelSphere size="small" variant="active" category="rules" />
        <ControlPanelSphere size="small" variant="active" category="opposite" />
        <ControlPanelSphere size="small" variant="active" category="result" />
      </div>
    </div>
  ),
};
