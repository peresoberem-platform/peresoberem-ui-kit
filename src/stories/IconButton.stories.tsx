import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import SettingIcon from '../icons/Setting';
import { IconButton, type IconButtonVariant } from '../index';

const tones: IconButtonVariant[] = ['yellow', 'white', 'emerald', 'light', 'line', 'blue', 'blueLight'];

const meta = {
  title: 'Inputs/IconButton',
  component: IconButton,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg, md, sm, xs, по умолчанию md. variant: yellow, white, emerald, light, line, blue, blueLight. icon — компонент иконки. У line нет фона. disabled у заливочных тонов — серый круг и белая иконка. Нажатие — состояние кнопки, отдельного пропа нет.',
      },
    },
  },
  argTypes: {
    icon: {
      control: 'object',
      description: 'Компонент иконки',
    },
  },
  args: {
    icon: <SettingIcon />,
    variant: 'yellow',
    size: 'md',
    'aria-label': 'Добавить',
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

const row = { display: 'flex', gap: 12, alignItems: 'center' } as const;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Добавить' });
    await expect(button).toHaveStyle({ width: '40px', height: '40px', padding: '5.25px' });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      {tones.map((variant) => (
        <IconButton key={variant} variant={variant} aria-label={variant} icon={<SettingIcon />} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const emerald = canvas.getByRole('button', { name: 'emerald' });
    await expect(emerald).toHaveStyle({ color: 'rgb(255, 255, 255)', backgroundColor: 'rgb(0, 149, 122)' });
    const blue = canvas.getByRole('button', { name: 'blue' });
    await expect(blue).toHaveStyle({ backgroundColor: 'rgb(34, 170, 224)' });
    const blueLight = canvas.getByRole('button', { name: 'blueLight' });
    await expect(blueLight).toHaveStyle({ backgroundColor: 'rgb(183, 234, 255)' });
    const line = canvas.getByRole('button', { name: 'line' });
    await expect(line).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(16, 24, 32)',
    });

    if (!import.meta.env.VITEST) return;
    const { userEvent } = await import('vitest/browser');
    const yellow = canvas.getByRole('button', { name: 'yellow' });
    await userEvent.pointer({ keys: '[MouseLeft>]', target: yellow });
    await expect(yellow).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)' });
    await userEvent.pointer({ keys: '[/MouseLeft]' });
    await expect(yellow).toHaveStyle({ backgroundColor: 'rgb(252, 215, 87)' });

    await userEvent.pointer({ keys: '[MouseLeft>]', target: emerald });
    await expect(emerald).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)', color: 'rgb(0, 149, 122)' });
    await userEvent.pointer({ keys: '[/MouseLeft]' });

    await userEvent.pointer({ keys: '[MouseLeft>]', target: line });
    await expect(line).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
    await userEvent.pointer({ keys: '[/MouseLeft]' });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <IconButton size="lg" aria-label="Большая" icon={<SettingIcon />} />
      <IconButton size="md" aria-label="Средняя" icon={<SettingIcon />} />
      <IconButton size="sm" aria-label="Маленькая" icon={<SettingIcon />} />
      <IconButton size="xs" aria-label="Очень маленькая" icon={<SettingIcon />} />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Большая' })).toHaveStyle({
      width: '80px',
      height: '80px',
      padding: '5.25px',
    });
    await expect(canvas.getByRole('button', { name: 'Средняя' })).toHaveStyle({
      width: '40px',
      height: '40px',
      padding: '5.25px',
    });
    await expect(canvas.getByRole('button', { name: 'Маленькая' })).toHaveStyle({
      width: '30px',
      height: '30px',
      padding: '5px',
    });
    await expect(canvas.getByRole('button', { name: 'Очень маленькая' })).toHaveStyle({
      width: '20px',
      height: '20px',
      padding: '1.25px',
    });

    const glyph = (name: string) => canvas.getByRole('button', { name }).querySelector('svg')!;
    await expect(glyph('Большая')).toHaveStyle({ width: '69.5px', height: '69.5px' });
    await expect(glyph('Средняя')).toHaveStyle({ width: '29.5px', height: '29.5px' });
    await expect(glyph('Маленькая')).toHaveStyle({ width: '20px', height: '20px' });
    await expect(glyph('Очень маленькая')).toHaveStyle({ width: '17.5px', height: '17.5px' });
    await expect(glyph('Средняя')).not.toHaveStyle({ width: '16px', height: '16px' });
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      {tones.map((variant) => (
        <IconButton key={variant} variant={variant} aria-label={variant} icon={<SettingIcon />} disabled />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const name of ['yellow', 'white', 'emerald', 'light', 'blue', 'blueLight']) {
      const button = canvas.getByRole('button', { name });
      await expect(button).toBeDisabled();
      await expect(button).toHaveStyle({
        backgroundColor: 'rgb(136, 135, 135)',
        color: 'rgb(255, 255, 255)',
      });
    }
    const line = canvas.getByRole('button', { name: 'line' });
    await expect(line).toBeDisabled();
    await expect(line).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
    });
  },
};
