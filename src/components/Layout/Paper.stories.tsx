import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { Paper } from '@peresoberem-platform/ui-kit';

function paperOf(canvas: { getByText: (text: string) => HTMLElement }) {
  return canvas.getByText('Содержимое').parentElement as HTMLElement;
}

function expectRaisedShadow(node: HTMLElement) {
  const shadow = getComputedStyle(node).boxShadow;
  expect(shadow).toContain('6px');
  expect(shadow.includes('16, 24, 32') || shadow.includes('rgba(16, 24, 32, 0.25)')).toBe(true);
}

const meta = {
  component: Paper,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'Пустая белая поверхность для любого содержимого. radius: small 5px, base 10px (по умолчанию), large 20px, circle — полный круг темы. Тень 0 0 6px цвета general-black 25%. Своего отступа нет. Серый фон и заливка примера только для наглядности.',
      },
    },
  },
  args: {
    children: 'Содержимое',
  },
  argTypes: {
    radius: { control: 'select', options: ['small', 'base', 'large', 'circle'] },
  },
  render: (args) => (
    <div style={{ background: 'var(--color-general-grey-light)', padding: 20 }}>
      <Paper {...args}>
        <div style={{ background: 'var(--color-general-blue-light)', minHeight: 40 }}>{args.children}</div>
      </Paper>
    </div>
  ),
} satisfies Meta<typeof Paper>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const paper = paperOf(canvas);
    const child = canvas.getByText('Содержимое');
    const style = getComputedStyle(paper);
    expect(paper.tagName).toBe('DIV');
    expect(style.backgroundColor).toBe('rgb(255, 255, 255)');
    expect(style.borderRadius).toBe('10px');
    expect(style.paddingTop).toBe('0px');
    expect(style.paddingRight).toBe('0px');
    expect(style.paddingBottom).toBe('0px');
    expect(style.paddingLeft).toBe('0px');
    expectRaisedShadow(paper);
    expect(getComputedStyle(child).backgroundColor).toBe('rgb(183, 234, 255)');
    expect(paper.tabIndex).toBe(-1);
  },
};

export const Small: Story = {
  args: { radius: 'small' },
  play: async ({ canvas }) => {
    const paper = paperOf(canvas);
    expect(getComputedStyle(paper).borderRadius).toBe('5px');
    expect(getComputedStyle(paper).backgroundColor).toBe('rgb(255, 255, 255)');
    expectRaisedShadow(paper);
  },
};

export const Base: Story = {
  args: { radius: 'base' },
  play: async ({ canvas }) => {
    expect(getComputedStyle(paperOf(canvas)).borderRadius).toBe('10px');
  },
};

export const Large: Story = {
  args: { radius: 'large' },
  play: async ({ canvas }) => {
    const paper = paperOf(canvas);
    expect(getComputedStyle(paper).borderRadius).toBe('20px');
    expectRaisedShadow(paper);
  },
};

export const Circle: Story = {
  args: { radius: 'circle' },
  render: (args) => (
    <div style={{ background: 'var(--color-general-grey-light)', padding: 20 }}>
      <Paper {...args} style={{ width: 80, height: 80 }}>
        <div style={{ background: 'var(--color-general-blue-light)', minHeight: 80 }}>{args.children}</div>
      </Paper>
    </div>
  ),
  play: async ({ canvas }) => {
    const paper = paperOf(canvas);
    expect(getComputedStyle(paper).borderRadius).toBe('50%');
    expectRaisedShadow(paper);
  },
};

export const ParentWidth: Story = {
  render: (args) => (
    <div style={{ width: 260, background: 'var(--color-general-grey-light)' }}>
      <Paper {...args}>
        <div style={{ background: 'var(--color-general-blue-light)', minHeight: 40 }}>{args.children}</div>
      </Paper>
    </div>
  ),
  play: async ({ canvas }) => {
    const paper = paperOf(canvas);
    expect(paper.getBoundingClientRect().width).toBe(260);
  },
};
