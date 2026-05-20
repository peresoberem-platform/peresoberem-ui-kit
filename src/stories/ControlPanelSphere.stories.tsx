import type { Meta, StoryObj } from '@storybook/react-vite';

import { ControlPanelSphere } from '../components/ControlPanelSphere';

const meta = {
  title: 'Components/ControlPanelSphere',
  component: ControlPanelSphere,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'full'] },
    type: {
      control: 'select',
      options: [
        'problem',
        'subjects',
        'after',
        'departments',
        'rules',
        'ally',
        'opposite',
        'solution',
        'reasons',
        'stages',
        'costs',
        'result',
      ],
    },
    state: {
      control: 'select',
      options: ['active', 'hover', 'disactive', 'disactiveHover', 'canceled'],
    },
  },
} satisfies Meta<typeof ControlPanelSphere>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    size: 'full',
    state: 'active',
    type: 'problem',
    text: 'Все сферы',
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <ControlPanelSphere size="full" state="active" text="Все сферы" />
        <ControlPanelSphere size="full" state="hover" text="Все сферы" />
        <ControlPanelSphere size="full" state="disactive" text="Все сферы" />
        <ControlPanelSphere size="full" state="disactiveHover" text="Субъекты" />
        <ControlPanelSphere size="full" state="canceled" text="Субъекты" />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <ControlPanelSphere size="small" state="active" />
        <ControlPanelSphere size="small" state="hover" />
        <ControlPanelSphere size="small" state="disactive" />
        <ControlPanelSphere size="small" state="disactiveHover" />
        <ControlPanelSphere size="small" state="canceled" />
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <ControlPanelSphere size="small" state="active" type="problem" />
        <ControlPanelSphere size="small" state="active" type="subjects" />
        <ControlPanelSphere size="small" state="active" type="rules" />
        <ControlPanelSphere size="small" state="active" type="opposite" />
        <ControlPanelSphere size="small" state="active" type="result" />
      </div>
    </div>
  ),
};
