import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import PlusIcon from '@peresoberem-platform/ui-kit/icons/Plus';
import SettingIcon from '@peresoberem-platform/ui-kit/icons/Setting';
import { Button, type ButtonSize } from '@peresoberem-platform/ui-kit';

const iconColors = [
  'subjects', 'after', 'reasons', 'departments', 'rules',
  'ally', 'opposite', 'solution', 'costs', 'stages',
  'result', 'main', 'yellow', 'black', 'white',
  'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
  'grey',
] as const;

const sizes: ButtonSize[] = ['xl', 'lg', 'md', 'sm', 'xs'];
const heights: Record<ButtonSize, string> = { xl: '40px', lg: '30px', md: '30px', sm: '25px', xs: '20px' };
const textSizes: Record<ButtonSize, string> = { xl: '18px', lg: '18px', md: '15px', sm: '15px', xs: '15px' };

const meta = {
  component: Button,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'iconStroke добавляет вокруг иконки круглую рамку её цвета. stroke задаёт внешнюю рамку компонента. width принимает число в пикселях, auto (по содержимому, по умолчанию), full (по ширине родителя) или square (по высоте, без боковых отступов). Пример: width={52}, width="auto", width="square" или width="full". Для миграции fixedSize передайте 180 для xl или 120 для остальных размеров. Скругление задаёт radius. size: xl 40px и 18px, lg 30px и 18px, md 30px и 15px, sm 25px и 15px, xs 20px и 15px, по умолчанию md. lg совпадает с md во всём, кроме текста. variant: filled или outline, по умолчанию filled. color: те же цвета, что у IconButton, включая yellowLight, greyLight и grey, по умолчанию main. radius: small, base, large или circle; без пропа угол 10px. stroke включает обводку цветом подписи. icon необязателен. iconPosition: start или end, по умолчанию start. При start иконка слева: xl 40px вплотную, lg, md и sm 20px с отступом 5px, xs 20px вплотную. При end иконка справа с тем же отступом. weight: light 300, normal 400, medium 500 или large 700, по умолчанию normal. uppercase по умолчанию false и сохраняет регистр подписи. secondaryColor принимает те же имена, что color, и на filled красит подпись и иконку. disabledVariant: filled, outline или muted, по умолчанию равен variant.',
      },
    },
  },
  args: {
    children: 'Кнопка',
    variant: 'filled',
    color: 'main',
    size: 'md',
    width: 'auto',
    disabled: false,
    stroke: false,
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Кнопка' });
    await expect(button).toHaveStyle({
      height: '30px',
      backgroundColor: 'rgb(252, 215, 87)',
      borderRadius: '10px',
      fontWeight: '400',
    });
    expect(button.querySelector('svg')).toBeNull();
  },
};

export const IconStroke: Story = {
  args: {
    children: 'Добавить',
    icon: <PlusIcon />,
    iconStroke: true,
    secondaryColor: 'black',
    color: 'yellow',
    radius: 'small',
  },
  play: async ({ canvas }) => {
    const host = canvas.getByRole('button', { name: 'Добавить' });
    await expect(host).toBeEnabled();
    await expect(host).toHaveStyle({ backgroundColor: 'rgb(252, 215, 87)' });
    await expect(host).not.toHaveAttribute('iconstroke');
    const slot = host.firstElementChild!;
    const style = getComputedStyle(slot);
    const ink = getComputedStyle(slot.querySelector('svg')!).color;
    await expect(ink).toBe('rgb(16, 24, 32)');
    await expect(style.boxShadow).toContain(ink);
    await expect(style.boxShadow).toContain('0px 0px 0px 1.5px');
    await expect(style.boxShadow).toContain('inset');
    await expect(style.borderTopLeftRadius).not.toBe(getComputedStyle(host).borderTopLeftRadius);
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button variant="filled">filled</Button>
      <Button variant="outline" color="subjects">
        outline
      </Button>
    </div>
  ),
};

const iconBox: Record<ButtonSize, number> = { xl: 40, lg: 20, md: 20, sm: 20, xs: 20 };

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Button key={size} size={size} icon={<SettingIcon />}>
          {size}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const button = canvas.getByRole('button', { name: size });
      await expect(button).toHaveStyle({ height: heights[size], fontSize: textSizes[size] });
      const slot = button.querySelector('span');
      const glyph = slot?.firstElementChild as HTMLElement | null;
      expect(slot?.offsetWidth).toBe(iconBox[size]);
      expect(glyph?.offsetWidth).toBe(iconBox[size]);
      expect(glyph?.offsetHeight).toBe(iconBox[size]);
      expect(slot!.getBoundingClientRect().left).toBeLessThan(
        button.getBoundingClientRect().left + button.offsetWidth / 2,
      );
      if (size === 'lg' || size === 'md') {
        expect(Math.round(slot!.getBoundingClientRect().left - button.getBoundingClientRect().left)).toBe(5);
      }
    }
  },
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button icon={<SettingIcon />}>С иконкой</Button>
      <Button>Без иконки</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const withIcon = canvas.getByRole('button', { name: 'С иконкой' });
    expect(withIcon.querySelector('svg')).not.toBeNull();
    const slot = withIcon.querySelector('span')!;
    expect(slot.getBoundingClientRect().left).toBeLessThan(
      withIcon.getBoundingClientRect().left + withIcon.offsetWidth / 2,
    );
    expect(canvas.getByRole('button', { name: 'Без иконки' }).querySelector('svg')).toBeNull();
  },
};

export const SecondaryColor: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {([
        'subjects', 'after', 'reasons', 'departments', 'rules',
        'ally', 'opposite', 'solution', 'costs', 'stages',
        'result', 'main', 'yellow', 'black', 'white',
        'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
        'grey',
      ] as const).map((secondaryColor) => (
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
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {([
        'subjects', 'after', 'reasons', 'departments', 'rules',
        'ally', 'opposite', 'solution', 'costs', 'stages',
        'result', 'main', 'yellow', 'black', 'white',
        'blueLight', 'blue', 'emerald', 'yellowLight', 'greyLight',
        'grey',
      ] as const).map((color) => (
        <Button key={color} color={color}>
          {color}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const color of iconColors) {
      expect(canvas.getByRole('button', { name: color })).toBeTruthy();
    }
    await expect(canvas.getByRole('button', { name: 'yellowLight' })).toHaveStyle({
      backgroundColor: 'rgb(255, 242, 203)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'greyLight' })).toHaveStyle({
      backgroundColor: 'rgb(230, 230, 230)',
      color: 'rgb(16, 24, 32)',
    });
    await expect(canvas.getByRole('button', { name: 'grey' })).toHaveStyle({
      backgroundColor: 'rgb(136, 135, 135)',
      color: 'rgb(255, 255, 255)',
    });
  },
};

export const IconPosition: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button icon={<SettingIcon />}>Слева</Button>
      <Button icon={<SettingIcon />} iconPosition="end">
        Справа
      </Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const start = canvas.getByRole('button', { name: 'Слева' });
    const end = canvas.getByRole('button', { name: 'Справа' });
    const startSlot = start.querySelector('span')!;
    const endSlot = end.querySelector('span')!;
    expect(startSlot.getBoundingClientRect().left).toBeLessThan(start.getBoundingClientRect().left + start.offsetWidth / 2);
    expect(endSlot.getBoundingClientRect().left).toBeGreaterThan(end.getBoundingClientRect().left + end.offsetWidth / 2);
    expect(endSlot.offsetWidth).toBe(20);
    expect(Math.round(end.getBoundingClientRect().right - endSlot.getBoundingClientRect().right)).toBe(5);
  },
};

export const Weight: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button weight="light">light</Button>
      <Button weight="normal">normal</Button>
      <Button weight="medium">medium</Button>
      <Button weight="large">large</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'light' })).toHaveStyle({ fontWeight: '300', fontSize: '15px' });
    await expect(canvas.getByRole('button', { name: 'normal' })).toHaveStyle({ fontWeight: '400', fontSize: '15px' });
    await expect(canvas.getByRole('button', { name: 'medium' })).toHaveStyle({ fontWeight: '500', fontSize: '15px' });
    await expect(canvas.getByRole('button', { name: 'large' })).toHaveStyle({ fontWeight: '700', fontSize: '15px' });
  },
};

export const Uppercase: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button>Как есть</Button>
      <Button uppercase>Как есть капс</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Как есть' })).toHaveStyle({ textTransform: 'none' });
    await expect(canvas.getByRole('button', { name: 'Как есть капс' })).toHaveStyle({ textTransform: 'uppercase' });
  },
};

export const FixedSize: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Button key={size} size={size} width={size === 'xl' ? 180 : 120}>
          {size}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('button', { name: 'xl' }).offsetWidth).toBe(180);
    for (const size of ['lg', 'md', 'sm', 'xs'] as const) {
      expect(canvas.getByRole('button', { name: size }).offsetWidth).toBe(120);
    }
  },
};

export const FullWidth: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Button width="full">На всю ширину</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByRole('button', { name: 'На всю ширину' }).offsetWidth).toBe(320);
  },
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      <Button>стандарт</Button>
      <Button radius="small">small</Button>
      <Button radius="base">base</Button>
      <Button radius="large">large</Button>
      <Button radius="circle">circle</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'стандарт' })).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByRole('button', { name: 'small' })).toHaveStyle({ borderRadius: '5px' });
    await expect(canvas.getByRole('button', { name: 'base' })).toHaveStyle({ borderRadius: '10px' });
    await expect(canvas.getByRole('button', { name: 'large' })).toHaveStyle({ borderRadius: '20px' });
    const circle = canvas.getByRole('button', { name: 'circle' });
    expect(parseFloat(getComputedStyle(circle).borderRadius)).toBeGreaterThanOrEqual(circle.offsetHeight / 2);
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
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

export const Square: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size, index) => (
        <Button key={size} width="square" size={size} radius="small">
          {index + 1}
        </Button>
      ))}
      <Button>Текст</Button>
      <Button width="auto">Текст</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    for (const [index, size] of sizes.entries()) {
      await expect(canvas.getByText(String(index + 1))).toHaveStyle({
        width: heights[size], height: heights[size], fontSize: textSizes[size],
        borderRadius: '5px', paddingLeft: '0px', paddingRight: '0px',
        alignItems: 'center', justifyContent: 'center',
      });
    }
    const [regular, explicitFalse] = canvas.getAllByText('Текст');
    const regularBox = regular.getBoundingClientRect();
    await expect(regularBox.width).toBeGreaterThan(regularBox.height);
    await expect(explicitFalse.getBoundingClientRect().width).toBe(regularBox.width);
  },
};

export const SquareInNarrowContainer: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, width: 100 }}>
      {(['xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Button key={size} data-testid={size} size={size} width="square">{size === 'xs' ? '123456' : '7'}</Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const root = canvas.getByTestId(size);
      const side = parseFloat(heights[size]);
      expect(root.getBoundingClientRect()).toMatchObject({ width: side, height: side });
    }
  },
};

export const WidthModes: Story = {
  render: () => (
    <div style={{ display: 'grid', width: 260 }}>
      <Button>А</Button>
      <Button width="auto">А</Button>
      <Button width={52}>52</Button>
      <Button width="full">Ряд</Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const [implicit, explicit] = canvas.getAllByText('А');
    expect(implicit.offsetWidth).toBe(explicit.offsetWidth);
    expect(implicit.offsetWidth).toBeLessThan(64);
    expect(canvas.getByText('52').offsetWidth).toBe(52);
    expect(canvas.getByText('Ряд').offsetWidth).toBe(260);
  },
};
