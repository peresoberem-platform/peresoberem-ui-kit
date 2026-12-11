import type { ComponentType } from 'react';
import { Description, IconGallery, IconItem, Primary, Title } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { IconButton } from '../index';
import type { GlyphProps } from '../icons';
import PlusStrokeIcon from '../icons/PlusStroke';
import SettingIcon from '../icons/Setting';

const modules = import.meta.glob('../icons/*.tsx', { eager: true }) as Record<
  string,
  { default?: ComponentType<GlyphProps> }
>;

const icons = Object.entries(modules)
  .filter(([path]) => !path.endsWith('/createGlyph.tsx'))
  .flatMap(([path, mod]) => {
    if (!mod.default) return [];
    return [{ name: path.split('/').pop()!.replace(/\.tsx$/, ''), Icon: mod.default }];
  })
  .sort((a, b) => a.name.localeCompare(b.name));

function IconsDocsPage() {
  return (
    <>
      <Title />
      <Description />
      <IconGallery>
        {icons.map(({ name, Icon }) => (
          <IconItem key={name} name={name}>
            <Icon style={{ width: 20, height: 20 }} />
          </IconItem>
        ))}
      </IconGallery>
      <Primary />
    </>
  );
}

const meta = {
  title: 'Iconography/Icons',
  component: PlusStrokeIcon,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'Пропы: className, style, size и color. size — сторона в пикселях, color — имя цвета. Без них размер 1em и цвет текста родителя. Свойств name и type нет. Импорт: import PlusStrokeIcon from \'@peresoberem-platform/ui-kit/icons/PlusStroke\'.',
      },
      page: IconsDocsPage,
    },
  },
} satisfies Meta<typeof PlusStrokeIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <span data-testid="white" style={{ color: 'rgb(255, 255, 255)', background: 'rgb(16, 24, 32)' }}>
        <PlusStrokeIcon />
      </span>
      <span data-testid="grey" style={{ color: 'rgb(136, 135, 135)' }}>
        <PlusStrokeIcon />
      </span>
      <span data-testid="sized">
        <SettingIcon size={24} color="subjects" />
      </span>
      <IconButton aria-label="Переопределение" icon={<SettingIcon size={16} color="black" />} />
    </div>
  ),
  play: async ({ canvas }) => {
    const white = canvas.getByTestId('white');
    const grey = canvas.getByTestId('grey');
    expect(getComputedStyle(white.querySelector('svg')!).color).toBe('rgb(255, 255, 255)');
    expect(getComputedStyle(grey.querySelector('svg')!).color).toBe('rgb(136, 135, 135)');

    const sized = canvas.getByTestId('sized').querySelector('svg')!;
    expect(sized).toHaveStyle({ width: '24px', height: '24px', color: 'rgb(13, 223, 147)' });

    const override = canvas.getByRole('button', { name: 'Переопределение' }).querySelector('svg')!;
    expect(override).toHaveStyle({ width: '16px', height: '16px', color: 'rgb(16, 24, 32)' });
  },
};
