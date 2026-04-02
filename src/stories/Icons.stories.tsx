import type { Meta, StoryObj } from '@storybook/react';
import {
  IconClose20PxLine,
  IconFavorite20PxLine,
  IconPlus20PxStroke,
  IconSeach20PxLine,
} from '../icons';

const meta: Meta = {
  title: 'UI/Icons',
  parameters: {
    layout: 'centered',
  },
};

export default meta;

function IconRow() {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 24,
        alignItems: 'center',
      }}
    >
      <IconClose20PxLine size={32} color="#101820" aria-label="Закрыть" />
      <IconPlus20PxStroke size={40} color="#22aae0" />
      <IconSeach20PxLine size={24} color="#888787" />
      <IconFavorite20PxLine size={28} color="#c00" />
    </div>
  );
}

export const Controllable: StoryObj = {
  render: () => <IconRow />,
};

export const Sizes: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
      <IconClose20PxLine size={16} color="#101820" />
      <IconClose20PxLine size={24} color="#101820" />
      <IconClose20PxLine size={32} color="#101820" />
      <IconClose20PxLine size={48} color="#101820" />
    </div>
  ),
};
