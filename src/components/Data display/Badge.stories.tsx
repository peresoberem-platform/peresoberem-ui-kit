import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { iconColors } from '../../icons/color';
import SettingIcon from '../../icons/Setting';
import { Badge, type ButtonSize } from '../../index';

const sizes: ButtonSize[] = ['lg', 'md', 'sm', 'xs'];
const heights: Record<ButtonSize, string> = { lg: '40px', md: '30px', sm: '25px', xs: '20px' };
const row = { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' } as const;

const meta = {
  component: Badge,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg 40px, md 30px, sm 25px, xs 20px, по умолчанию md. variant: filled или outline, по умолчанию filled. color: те же цвета, что у Button, по умолчанию main. Угол всегда 10px, пропа формы нет. stroke включает обводку цветом подписи. icon необязателен и стоит слева: lg 40px вплотную, md и sm 20px с отступом 5px, xs 20px вплотную. secondaryColor принимает те же имена, что color, и на filled красит подпись и иконку. Ширина следует подписи. Корень — span: без фокуса, hover и disabled.',
      },
    },
  },
  args: {
    children: 'Значок',
    variant: 'filled',
    color: 'main',
    size: 'md',
    stroke: false,
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const badge = canvas.getByText('Значок');
    await expect(badge.tagName).toBe('SPAN');
    await expect(badge.tabIndex).toBe(-1);
    await expect(badge).toHaveStyle({
      height: '30px',
      backgroundColor: 'rgb(252, 215, 87)',
      borderRadius: '10px',
    });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Badge variant="filled">filled</Badge>
      <Badge variant="outline" color="subjects">
        outline
      </Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <Badge key={size} size={size} icon={<SettingIcon />}>
          {size}
        </Badge>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const iconBox: Record<ButtonSize, number> = { lg: 40, md: 20, sm: 20, xs: 20 };
    for (const size of sizes) {
      const badge = canvas.getByText(size);
      await expect(badge).toHaveStyle({ height: heights[size] });
      const slot = badge.querySelector('span');
      expect(slot?.getBoundingClientRect().width).toBe(iconBox[size]);
    }
  },
};

export const SecondaryColor: Story = {
  render: () => (
    <div style={row}>
      {iconColors.map((secondaryColor) => (
        <Badge key={secondaryColor} color="black" secondaryColor={secondaryColor}>
          {secondaryColor}
        </Badge>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={row}>
      {iconColors.map((color) => (
        <Badge key={color} color={color}>
          {color}
        </Badge>
      ))}
    </div>
  ),
};

export const Stroke: Story = {
  render: () => <Badge stroke>Обводка</Badge>,
};

export const WithIcon: Story = {
  render: () => (
    <div style={row}>
      <Badge icon={<SettingIcon />}>С иконкой</Badge>
      <Badge>Коротко</Badge>
      <Badge>Длинная подпись значка</Badge>
    </div>
  ),
  play: async ({ canvas }) => {
    const short = canvas.getByText('Коротко');
    const long = canvas.getByText('Длинная подпись значка');
    expect(long.getBoundingClientRect().width).toBeGreaterThan(short.getBoundingClientRect().width);
  },
};
