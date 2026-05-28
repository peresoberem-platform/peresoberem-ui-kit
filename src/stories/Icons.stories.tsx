import type { ComponentType } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import type { IconProps } from '../icons';
import * as GeneratedIcons from '../icons/generated';
import {
  IconClose20PxLine,
  IconFavorite20PxLine,
  IconPlus20PxStroke,
  IconSeach20PxLine,
} from '../icons';

type IconComponent = ComponentType<IconProps>;

const catalogEntries = (Object.entries(GeneratedIcons) as [string, IconComponent][])
  .filter(([name, C]) => name.startsWith('Icon') && typeof C === 'function')
  .sort(([a], [b]) => a.localeCompare(b));

const meta = {
  title: 'Icons/Gallery',
  parameters: {
    layout: 'padded',
  },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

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

export const Controllable: Story = {
  render: () => <IconRow />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}>
      <IconClose20PxLine size={16} color="#101820" />
      <IconClose20PxLine size={24} color="#101820" />
      <IconClose20PxLine size={32} color="#101820" />
      <IconClose20PxLine size={48} color="#101820" />
    </div>
  ),
};

type GalleryArgs = {
  gallerySize: number;
  galleryColor: string;
};

/** Все SVG из `src/icons/svg` (компоненты из `generated.tsx`). */
export const AllFromSvgFolder: StoryObj<GalleryArgs> = {
  args: {
    gallerySize: 32,
    galleryColor: '#101820',
  },
  argTypes: {
    gallerySize: {
      control: { type: 'number', min: 12, max: 96, step: 2 },
    },
    galleryColor: { control: 'color' },
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story:
          'Список из `import * from icons/generated`. После добавления файлов в `src/icons/svg` выполните `npm run icons:generate`.',
      },
    },
  },
  render: (args) => (
    <div style={{ padding: 24 }}>
      <p style={{ margin: '0 0 16px', fontSize: 14, color: '#666' }}>
        Всего иконок: {catalogEntries.length}.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 16,
        }}
      >
        {catalogEntries.map(([name, Icon]) => (
          <div
            key={name}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              padding: 12,
              borderRadius: 8,
              background: '#f6f6f6',
              border: '1px solid #e8e8e8',
              wordBreak: 'break-word',
            }}
            title={name}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: Math.max(args.gallerySize, 40),
              }}
            >
              <Icon size={args.gallerySize} color={args.galleryColor} aria-hidden />
            </span>
            <span style={{ fontSize: 10, lineHeight: 1.3, textAlign: 'center', color: '#333' }}>
              {name}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};
