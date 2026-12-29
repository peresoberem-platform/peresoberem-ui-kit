import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { Separator } from '@peresoberem-platform/ui-kit';

const lineColor = 'rgb(136, 135, 135)';

const meta = {
  component: Separator,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'flexItem: по умолчанию false. Если true, вертикальный разделитель растягивается по высоте flex-контейнера. Без него вертикальная линия внутри flex с высотой auto получает высоту 0px. orientation: horizontal (по умолчанию) или vertical. variant: fullWidth (по умолчанию), inset, middle или другая строка. inset отступает 20px от начала, middle — с обоих концов. Неизвестная строка рисуется как fullWidth. Текста посередине линии нет.',
      },
    },
  },
  args: {
    flexItem: false,
    orientation: 'horizontal',
    variant: 'fullWidth',
  },
  argTypes: {
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    variant: { control: 'select', options: ['fullWidth', 'inset', 'middle'] },
  },
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div style={{ width: 240 }}>
      <div style={{ background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px' }}>Сверху</div>
      <Separator {...args} />
      <div style={{ background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px' }}>Снизу</div>
    </div>
  ),
  play: async ({ canvas }) => {
    const divider = canvas.getByRole('separator');
    await expect(divider).toHaveStyle({
      height: '1.5px',
      backgroundColor: lineColor,
    });
    expect(divider.getBoundingClientRect().width).toBe(240);
  },
};

export const Orientation: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (args) => (
    <div style={{ display: 'flex', height: 80, width: 240 }}>
      <div style={{ background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px', flex: 1 }}>Слева</div>
      <Separator {...args} />
      <div style={{ background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px', flex: 1 }}>Справа</div>
    </div>
  ),
  play: async ({ canvas }) => {
    const divider = canvas.getByRole('separator');
    expect(divider).toHaveAttribute('aria-orientation', 'vertical');
    await expect(divider).toHaveStyle({
      width: '1.5px',
      backgroundColor: lineColor,
    });
    expect(divider.getBoundingClientRect().height).toBe(80);
  },
};

export const FlexItem: Story = {
  args: {
    orientation: 'vertical',
    flexItem: true,
  },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'stretch' }}>
      <div style={{ height: 40, width: 40, background: { background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px' }.background }} />
      <Separator {...args} />
      <div style={{ height: 40, width: 40, background: { background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px' }.background }} />
    </div>
  ),
  play: async ({ canvas }) => {
    const divider = canvas.getByRole('separator');
    expect(divider.getBoundingClientRect().height).toBe(40);
    await expect(divider).toHaveStyle({
      width: '1.5px',
      backgroundColor: lineColor,
    });
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ width: 240 }}>
      <div style={{ background: 'var(--color-general-black)', color: 'var(--color-general-white)', padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>fullWidth</div>
        <Separator aria-label="fullWidth" />
        <div>inset</div>
        <Separator aria-label="inset" variant="inset" />
        <div>middle</div>
        <Separator aria-label="middle" variant="middle" />
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const fullWidth = canvas.getByRole('separator', { name: 'fullWidth' });
    const inset = canvas.getByRole('separator', { name: 'inset' });
    const middle = canvas.getByRole('separator', { name: 'middle' });

    await expect(fullWidth).toHaveStyle({
      height: '1.5px',
      backgroundColor: lineColor,
    });
    expect(fullWidth.getBoundingClientRect().width).toBe(216);

    await expect(inset).toHaveStyle({
      height: '1.5px',
      marginLeft: '20px',
      backgroundColor: lineColor,
    });
    expect(inset.getBoundingClientRect().width).toBe(196);

    await expect(middle).toHaveStyle({
      height: '1.5px',
      marginLeft: '20px',
      marginRight: '20px',
      backgroundColor: lineColor,
    });
    expect(middle.getBoundingClientRect().width).toBe(176);
  },
};
