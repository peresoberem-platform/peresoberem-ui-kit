import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import SettingIcon from '../icons/Setting';
import { MixButton, type MixButtonSize, type MixButtonVariant } from '../index';

const sizes: MixButtonSize[] = ['lg', 'md', 'sm'];
const variants: MixButtonVariant[] = ['main', 'yellow', 'light', 'white', 'black', 'grey'];
const boxes: Record<MixButtonSize, { width: number; height: number; fontSize: string }> = {
  lg: { width: 160, height: 40, fontSize: '18px' },
  md: { width: 120, height: 30, fontSize: '15px' },
  sm: { width: 120, height: 20, fontSize: '15px' },
};

const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

const meta = {
  title: 'Inputs/MixButton',
  component: MixButton,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg, md, sm, по умолчанию md. variant: main, yellow, light, white, black, grey. icon — необязательный компонент иконки слева. disabled убирает заливку и рисует серый контур.',
      },
    },
  },
  args: {
    children: 'Кнопка',
    variant: 'main',
    size: 'md',
    disabled: false,
    icon: <SettingIcon />,
  },
} satisfies Meta<typeof MixButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Кнопка' });
    expect(button.offsetWidth).toBe(120);
    expect(button.offsetHeight).toBe(30);
    await expect(button).toHaveStyle({ fontSize: '15px', backgroundColor: 'rgb(230, 230, 230)' });
    expect(button.querySelector('[class*="icon"]')?.getBoundingClientRect().height).toBe(30);
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      {variants.map((variant) => (
        <MixButton key={variant} variant={variant} size="md" icon={<SettingIcon />}>
          {variant}
        </MixButton>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(getComputedStyle(canvas.getByRole('button', { name: 'main' })).backgroundColor).toBe(
      'rgb(230, 230, 230)',
    );
    expect(getComputedStyle(canvas.getByRole('button', { name: 'yellow' })).backgroundColor).toBe(
      'rgb(252, 215, 87)',
    );
    expect(getComputedStyle(canvas.getByRole('button', { name: 'black' })).color).toBe('rgb(255, 255, 255)');
    expect(getComputedStyle(canvas.getByRole('button', { name: 'grey' })).color).toBe('rgb(255, 255, 255)');
    expect(getComputedStyle(canvas.getByRole('button', { name: 'black' }).querySelector('path')!).fill).toBe(
      'rgb(255, 255, 255)',
    );
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <MixButton key={size} size={size} icon={<SettingIcon />}>
          {size}
        </MixButton>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const button = canvas.getByRole('button', { name: size });
      const box = boxes[size];
      expect(button.offsetWidth).toBe(box.width);
      expect(button.offsetHeight).toBe(box.height);
      expect(button.querySelector('[class*="icon"]')?.getBoundingClientRect().height).toBe(box.height);
      await expect(button).toHaveStyle({ fontSize: box.fontSize });
    }
  },
};

export const WithoutIcon: Story = {
  args: { icon: undefined },
  render: (args) => <MixButton {...args} icon={undefined} />,
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Кнопка' });
    expect(button.querySelector('[class*="icon"]')).toBeNull();
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      {variants.map((variant) => (
        <MixButton key={variant} variant={variant} icon={<SettingIcon />} disabled>
          {variant}
        </MixButton>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /main/ });
    await expect(button).toBeDisabled();
    expect(getComputedStyle(button).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(button).borderColor).toBe('rgb(136, 135, 135)');
    expect(getComputedStyle(button).color).toBe('rgb(136, 135, 135)');
  },
};
