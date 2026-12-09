import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';

import { IconButton } from '../index';

const meta = {
  title: 'IconButtons/IconButton',
  component: IconButton,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Close: Story = {
  args: { icon: 'close' },
};

export const CloseWhite: Story = {
  args: { icon: 'close', tone: 'white' },
  render: (args) => (
    <div style={{ background: '#101820', padding: 16 }}>
      <IconButton {...args} />
    </div>
  ),
};

export const ClosePressed: Story = {
  args: { icon: 'close' },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Закрыть' });
    await userEvent.pointer({ keys: '[MouseLeft>]', target: button });
  },
};

export const Chevron: Story = {
  args: { icon: 'chevron', direction: 'up', tone: 'emerald' },
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      <div style={{ display: 'flex', gap: 20 }}>
        {(['up', 'right', 'down', 'left'] as const).map((direction) => (
          <IconButton key={direction} icon="chevron" direction={direction} tone="emerald" />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 20, background: '#e6e6e6', padding: 20 }}>
        {(['up', 'right', 'down', 'left'] as const).map((direction) => (
          <IconButton key={direction} icon="chevron" direction={direction} tone="white" />
        ))}
      </div>
    </div>
  ),
};

export const Visibility: Story = {
  args: { icon: 'visibility', visible: true },
  render: () => (
    <div style={{ display: 'flex', gap: 24 }}>
      <IconButton icon="visibility" visible />
      <IconButton icon="visibility" visible={false} />
    </div>
  ),
};

export const Back: Story = {
  args: { icon: 'back', tone: 'emerald', shape: 'full' },
  render: () => (
    <div style={{ display: 'flex', gap: 20 }}>
      <IconButton icon="back" tone="emerald" shape="full" />
      <IconButton icon="back" tone="yellow" shape="full" />
      <IconButton icon="back" tone="emerald" shape="stroke" />
      <IconButton icon="back" tone="yellow" shape="stroke" />
    </div>
  ),
};

const searchTones = [
  'emerald40Filled',
  'emerald40FilledInset',
  'white40Outline',
  'white40OutlineInset',
  'grey40Filled',
] as const;

export const Search: Story = {
  args: { icon: 'search', tone: 'emerald40Filled' },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {searchTones.map((tone) => (
        <IconButton key={tone} icon="search" tone={tone} />
      ))}
    </div>
  ),
};

const notificationTones = [
  'emerald40Filled',
  'grey40Filled',
  'white40Outline',
  'white40OutlineInset',
  'emerald40FilledInset',
  'warning20Filled',
  'white20Glyph',
  'grey20Filled',
  'emerald20Filled',
] as const;

export const Notification: Story = {
  args: { icon: 'notification', tone: 'emerald40Filled' },
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
      {notificationTones.map((tone) => (
        <IconButton key={tone} icon="notification" tone={tone} />
      ))}
    </div>
  ),
};

export const Question: Story = {
  args: { icon: 'question', glyph: 'line' },
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <IconButton icon="question" glyph="line" />
      <IconButton icon="question" glyph="stroke" />
      <IconButton icon="question" glyph="line" disabled />
      <IconButton icon="question" glyph="stroke" disabled />
    </div>
  ),
};

const cardIcons = ['favorite', 'like', 'dislike', 'doubleLike', 'comments', 'edit'] as const;

export const CardActions: Story = {
  args: { icon: 'favorite', shape: 'bare' },
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {cardIcons.map((icon) => (
        <IconButton key={icon} icon={icon} shape="bare" />
      ))}
    </div>
  ),
};

export const CardActionHover: Story = {
  args: { icon: 'like', shape: 'bare' },
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole('button', { name: 'like' }));
  },
};

const roundIcons = [
  'createLine',
  'createStroke',
  'menuLine',
  'menuStroke',
  'rollUpLine',
  'rollUpStroke',
  'rollDownLine',
  'rollDownStroke',
] as const;

export const RoundCardActions: Story = {
  args: { icon: 'createLine', shape: 'round', tone: 'white' },
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {roundIcons.map((icon) => (
        <IconButton key={`${icon}-white`} icon={icon} shape="round" tone="white" />
      ))}
      {roundIcons.map((icon) => (
        <IconButton key={`${icon}-emerald`} icon={icon} shape="round" tone="emerald" />
      ))}
      {roundIcons.map((icon) => (
        <IconButton key={`${icon}-gray`} icon={icon} shape="round" tone="gray" />
      ))}
    </div>
  ),
};

const profileIcons = ['settings', 'profile', 'filters', 'followers', 'link'] as const;

export const ProfileActions: Story = {
  args: { icon: 'settings', shape: 'profile' },
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {profileIcons.map((icon) => (
        <IconButton key={icon} icon={icon} shape="profile" />
      ))}
      <IconButton icon="settings" shape="profile" disabled />
    </div>
  ),
};

export const ProfileMenu: Story = {
  args: { icon: 'profile', shape: 'menu' },
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <IconButton icon="profile" shape="menu" />
      <IconButton icon="logOut" shape="menu" />
      <IconButton icon="profile" shape="menu" disabled />
      <IconButton icon="logOut" shape="menu" disabled />
    </div>
  ),
};

const panelIcons = ['tipsOn', 'tipsOff', 'online', 'offline', 'instruction'] as const;

export const ControlPanel: Story = {
  args: { icon: 'tipsOn', tone: 'default' },
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {panelIcons.map((icon) => (
        <IconButton key={icon} icon={icon} />
      ))}
      {panelIcons.map((icon) => (
        <IconButton key={`${icon}-off`} icon={icon} disabled />
      ))}
      <IconButton icon="tipsOn" tone="inactive" />
    </div>
  ),
};

const formatIcons = ['title', 'bold', 'italic', 'bullet', 'link', 'numbered'] as const;

export const TextFormat: Story = {
  args: { icon: 'bold', shape: 'format' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: 12 }}>
      {formatIcons.map((icon) => (
        <IconButton key={icon} icon={icon} shape="format" />
      ))}
      {formatIcons.map((icon) => (
        <IconButton key={`${icon}-off`} icon={icon} shape="format" disabled />
      ))}
      {formatIcons.map((icon) => (
        <IconButton key={`${icon}-on`} icon={icon} shape="format" selected />
      ))}
    </div>
  ),
};
