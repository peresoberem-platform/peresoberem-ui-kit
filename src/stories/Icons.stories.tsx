import type { ComponentType } from 'react';
import { Description, IconGallery, IconItem, Primary, Title } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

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
  title: 'Data display/Icons',
  component: PlusStrokeIcon,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'Пропы: className и style. Размер задаёт бокс родителя, цвет монохромного глифа — цвет текста родителя. Свойств name, type, size и color нет. Импорт: import PlusStrokeIcon from \'@peresoberem-platform/ui-kit/icons/PlusStroke\'.',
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
      <span data-testid="boxed" style={{ fontSize: 24 }}>
        <SettingIcon />
      </span>
    </div>
  ),
  play: async ({ canvas }) => {
    const white = canvas.getByTestId('white');
    const grey = canvas.getByTestId('grey');
    expect(getComputedStyle(white.querySelector('svg')!).color).toBe('rgb(255, 255, 255)');
    expect(getComputedStyle(grey.querySelector('svg')!).color).toBe('rgb(136, 135, 135)');

    const boxed = canvas.getByTestId('boxed').querySelector('svg')!;
    expect(boxed).toHaveStyle({ width: '24px', height: '24px' });
  },
};
