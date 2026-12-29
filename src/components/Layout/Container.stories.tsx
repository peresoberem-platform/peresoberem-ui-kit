import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { Container } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Container,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'Центрированная коробка на всю ширину родителя. maxWidth: sm, md, lg, xl (по умолчанию) или false. С порога темы коробка не шире него: md 768px, lg 1080px, xl 1440px. Ниже порога потолка нет. sm и false потолок не ставят. fixed добавляет потолок текущего порога, и если подходит ещё и maxWidth, берётся меньший. Отступ 20px со всех сторон, внутри max-width. disableGutters убирает левый и правый, disableVerticalGutters — верхний и нижний. Серый и голубой фон в примерах только для наглядности.',
      },
    },
  },
  args: {
    className: 'bg-general-grey-light',
    maxWidth: 'xl',
    fixed: false,
    disableGutters: false,
    children: 'Содержимое страницы',
  },
  render: (args) => (
    <Container {...args}>
      <div className="bg-general-blue-light">{args.children}</div>
    </Container>
  ),
  argTypes: {
    maxWidth: { control: 'select', options: ['sm', 'md', 'lg', 'xl', false] },
    fixed: { control: 'boolean' },
    disableGutters: { control: 'boolean' },
    disableVerticalGutters: { control: 'boolean' },
  },
} satisfies Meta<typeof Container>;

export default meta;

type Story = StoryObj<typeof meta>;

function frameParameters(width: number, height: number) {
  return {
    viewport: {
      options: {
        frame: {
          name: `${width}x${height}`,
          styles: { width: `${width}px`, height: `${height}px` },
          type: 'desktop',
        },
      },
    },
  } as const;
}

function box(canvas: { getByText: (text: string) => HTMLElement }) {
  return canvas.getByText('Содержимое страницы').parentElement as HTMLElement;
}

export const Default: Story = {
  parameters: frameParameters(1920, 1080),
  globals: { viewport: { value: 'frame', isRotated: false } },
  play: async ({ canvas }) => {
    const node = box(canvas);
    const view = node.ownerDocument.defaultView;
    expect(view?.innerWidth).toBe(1920);
    expect(view?.innerHeight).toBe(1080);
    expect(getComputedStyle(node).maxWidth).toBe('1440px');
    expect(node.getBoundingClientRect().width).toBe(1440);
    expect(getComputedStyle(node).paddingTop).toBe('20px');
    expect(getComputedStyle(node).paddingRight).toBe('20px');
    expect(getComputedStyle(node).paddingBottom).toBe('20px');
    expect(getComputedStyle(node).paddingLeft).toBe('20px');
  },
};

export const Uncapped: Story = {
  parameters: frameParameters(1920, 1080),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: { maxWidth: false },
  play: async ({ canvas }) => {
    const node = box(canvas);
    expect(getComputedStyle(node).maxWidth).toBe('none');
    expect(node.getBoundingClientRect().width).toBe(1920);
    expect(getComputedStyle(node).paddingLeft).toBe('20px');
  },
};

export const Fixed: Story = {
  parameters: frameParameters(900, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: { fixed: true, maxWidth: 'lg' },
  play: async ({ canvas }) => {
    const node = box(canvas);
    const child = node.firstElementChild as HTMLElement;
    expect(node.ownerDocument.defaultView?.innerWidth).toBe(900);
    expect(getComputedStyle(node).maxWidth).toBe('768px');
    expect(node.getBoundingClientRect().width).toBe(768);
    expect(getComputedStyle(node).backgroundColor).toBe('rgb(230, 230, 230)');
    expect(getComputedStyle(child).backgroundColor).toBe('rgb(183, 234, 255)');
    expect(getComputedStyle(node).paddingLeft).toBe('20px');
  },
};

export const NoGutters: Story = {
  parameters: frameParameters(1920, 1080),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: { disableGutters: true, children: 'Без боковых' },
  render: () => (
    <div>
      <Container disableGutters className="bg-general-grey-light">
        <div className="bg-general-blue-light">Без боковых</div>
      </Container>
      <Container disableVerticalGutters className="bg-general-grey-light">
        <div className="bg-general-blue-light">Без вертикальных</div>
      </Container>
    </div>
  ),
  play: async ({ canvas }) => {
    const horizontal = canvas.getByText('Без боковых').parentElement as HTMLElement;
    const vertical = canvas.getByText('Без вертикальных').parentElement as HTMLElement;
    expect(getComputedStyle(horizontal).paddingLeft).toBe('0px');
    expect(getComputedStyle(horizontal).paddingRight).toBe('0px');
    expect(getComputedStyle(horizontal).paddingTop).toBe('20px');
    expect(getComputedStyle(vertical).paddingTop).toBe('0px');
    expect(getComputedStyle(vertical).paddingBottom).toBe('0px');
    expect(getComputedStyle(vertical).paddingLeft).toBe('20px');
  },
};
