import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { iconColors } from '../../icons/color';
import SettingIcon from '../../icons/Setting';
import { Button, type ButtonSize } from '../../index';

const sizes: ButtonSize[] = ['lg', 'md', 'sm', 'xs'];
const heights: Record<ButtonSize, string> = { lg: '40px', md: '30px', sm: '25px', xs: '20px' };

const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

const meta = {
  component: Button,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg 40px и 18px, md 30px и 15px, sm 25px и 15px, xs 20px и 15px, по умолчанию md. variant: filled или outline, по умолчанию filled. color: те же цвета, что у IconButton, по умолчанию main. shape: circle или square, по умолчанию circle; у circle скругление полное, у square радиус 5px. stroke включает обводку цветом подписи. icon необязателен и стоит слева: lg 40px вплотную, md и sm 20px с отступом 5px, xs 20px вплотную. secondaryColor принимает те же имена, что color, и на filled красит подпись и иконку. fixedSize задаёт ширину 180px у lg и 120px у md, sm и xs. fullWidth растягивает кнопку на родителя. disabledVariant: filled, outline или muted, по умолчанию равен variant.',
      },
    },
  },
  args: {
    children: 'Кнопка',
    variant: 'filled',
    color: 'main',
    shape: 'circle',
    size: 'md',
    disabled: false,
    fullWidth: false,
    fixedSize: false,
    stroke: false,
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Кнопка' });
    await expect(button).toHaveStyle({ height: '30px', backgroundColor: 'rgb(252, 215, 87)' });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Button variant="filled">filled</Button>
      <Button variant="outline" color="subjects">
        outline
      </Button>
    </div>
  ),
};

const iconBox: Record<ButtonSize, number> = { lg: 40, md: 20, sm: 20, xs: 20 };

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <Button key={size} size={size} icon={<SettingIcon />}>
          {size}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const button = canvas.getByRole('button', { name: size });
      await expect(button).toHaveStyle({ height: heights[size] });
      const slot = button.querySelector('span');
      const glyph = slot?.firstElementChild as HTMLElement | null;
      expect(slot?.offsetWidth).toBe(iconBox[size]);
      expect(glyph?.offsetWidth).toBe(iconBox[size]);
      expect(glyph?.offsetHeight).toBe(iconBox[size]);
    }
  },
};

export const WithIcon: Story = {
  render: () => (
    <div style={row}>
      <Button icon={<SettingIcon />}>С иконкой</Button>
      <Button>Без иконки</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const withIcon = canvas.getByRole('button', { name: 'С иконкой' });
    expect(withIcon.querySelector('svg')).not.toBeNull();
    expect(canvas.getByRole('button', { name: 'Без иконки' }).querySelector('svg')).toBeNull();
  },
};

export const SecondaryColor: Story = {
  render: () => (
    <div style={row}>
      {iconColors.map((secondaryColor) => (
        <Button key={secondaryColor} color="black" secondaryColor={secondaryColor} icon={<SettingIcon />}>
          {secondaryColor}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(getComputedStyle(canvas.getByRole('button', { name: 'white' })).color).toBe(
      'rgb(255, 255, 255)',
    );
    expect(getComputedStyle(canvas.getByRole('button', { name: 'black' })).color).toBe(
      'rgb(16, 24, 32)',
    );
  },
};

export const Colors: Story = {
  render: () => (
    <div style={row}>
      {iconColors.map((color) => (
        <Button key={color} color={color}>
          {color}
        </Button>
      ))}
    </div>
  ),
};

export const FixedSize: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <Button key={size} size={size} fixedSize>
          {size}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('button', { name: 'lg' }).offsetWidth).toBe(180);
    for (const size of ['md', 'sm', 'xs'] as const) {
      expect(canvas.getByRole('button', { name: size }).offsetWidth).toBe(120);
    }
  },
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Button fullWidth>На всю ширину</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('button', { name: 'На всю ширину' }).offsetWidth).toBe(320);
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={row}>
      <Button disabled>Заливка</Button>
      <Button variant="outline" color="subjects" disabled>
        Контур
      </Button>
      <Button variant="filled" color="subjects" disabledVariant="muted" disabled>
        Приглушённая
      </Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const filled = canvas.getByRole('button', { name: 'Заливка' });
    await expect(filled).toBeDisabled();
    await expect(filled).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
      borderTopWidth: '0px',
    });

    const outline = canvas.getByRole('button', { name: 'Контур' });
    await expect(outline).toBeDisabled();
    await expect(outline).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(136, 135, 135)',
      borderTopWidth: '0px',
    });

    const muted = canvas.getByRole('button', { name: 'Приглушённая' });
    await expect(muted).toBeDisabled();
    await expect(muted).toHaveStyle({
      backgroundColor: 'rgb(195, 247, 228)',
      color: 'rgb(16, 24, 32)',
    });
  },
};
