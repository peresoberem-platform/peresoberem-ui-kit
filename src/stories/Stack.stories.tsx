import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { Divider, Stack } from '../index';

const itemStyle = {
  padding: '8px 12px',
  background: 'var(--color-bg-main)',
  color: 'var(--color-white-base)',
} as const;

function Item({ children }: { children: string }) {
  return <div style={itemStyle}>{children}</div>;
}

const items = [
  <Item key="first">Первый</Item>,
  <Item key="second">Второй</Item>,
  <Item key="third">Третий</Item>,
];

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'direction: column (по умолчанию), column-reverse, row, row-reverse. divider — узел между соседними детьми. spacing — число шагов по 8px, по умолчанию 0: spacing={2} даёт зазор 16px. Выравнивания, переноса и useFlexGap нет.',
      },
    },
  },
  args: {
    direction: 'column',
    spacing: 0,
  },
  argTypes: {
    direction: {
      control: 'select',
      options: ['column', 'column-reverse', 'row', 'row-reverse'],
    },
    divider: { control: false },
  },
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Stack {...args}>{items}</Stack>,
  play: async ({ canvas }) => {
    const first = canvas.getByText('Первый');
    const second = canvas.getByText('Второй');
    const stack = first.parentElement!;
    expect(getComputedStyle(stack).flexDirection).toBe('column');
    expect(first.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      second.getBoundingClientRect().top,
    );
  },
};

export const Row: Story = {
  args: { direction: 'row' },
  render: (args) => <Stack {...args}>{items}</Stack>,
  play: async ({ canvas }) => {
    const first = canvas.getByText('Первый');
    const second = canvas.getByText('Второй');
    const stack = first.parentElement!;
    expect(getComputedStyle(stack).flexDirection).toBe('row');
    expect(first.getBoundingClientRect().right).toBeLessThanOrEqual(
      second.getBoundingClientRect().left,
    );
  },
};

export const ColumnReverse: Story = {
  args: { direction: 'column-reverse' },
  render: (args) => <Stack {...args}>{items}</Stack>,
  play: async ({ canvas }) => {
    const first = canvas.getByText('Первый');
    const second = canvas.getByText('Второй');
    const stack = first.parentElement!;
    expect(getComputedStyle(stack).flexDirection).toBe('column-reverse');
    expect(first.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      second.getBoundingClientRect().bottom,
    );
  },
};

export const RowReverse: Story = {
  args: { direction: 'row-reverse' },
  render: (args) => <Stack {...args}>{items}</Stack>,
  play: async ({ canvas }) => {
    const first = canvas.getByText('Первый');
    const second = canvas.getByText('Второй');
    const stack = first.parentElement!;
    expect(getComputedStyle(stack).flexDirection).toBe('row-reverse');
    expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      second.getBoundingClientRect().right,
    );
  },
};

export const Spacing: Story = {
  args: { spacing: 2 },
  render: (args) => <Stack {...args}>{items}</Stack>,
  play: async ({ canvas }) => {
    const first = canvas.getByText('Первый');
    const second = canvas.getByText('Второй');
    const stack = first.parentElement!;
    expect(getComputedStyle(stack).gap).toBe('16px');
    expect(second.getBoundingClientRect().top - first.getBoundingClientRect().bottom).toBe(16);
  },
};

export const WithDivider: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Stack aria-label="Колонка с разделителем" divider={<Divider />}>
        {items}
      </Stack>
      <Stack aria-label="Ряд с разделителем" direction="row" divider={<Divider />}>
        <div style={{ ...itemStyle, height: 40 }}>Первый</div>
        <div style={{ ...itemStyle, height: 40 }}>Второй</div>
        <div style={{ ...itemStyle, height: 40 }}>Третий</div>
      </Stack>
    </div>
  ),
  play: async ({ canvas }) => {
    const column = canvas.getByLabelText('Колонка с разделителем');
    const row = canvas.getByLabelText('Ряд с разделителем');
    const columnDividers = column.querySelectorAll('hr');
    const rowDividers = row.querySelectorAll('hr');

    expect(columnDividers).toHaveLength(2);
    expect(rowDividers).toHaveLength(2);

    for (const divider of columnDividers) {
      expect(divider.getAttribute('aria-orientation')).not.toBe('vertical');
      expect(divider.getBoundingClientRect().height).toBe(1.5);
    }

    const rowBox = row.getBoundingClientRect();
    for (const divider of rowDividers) {
      expect(divider).toHaveAttribute('aria-orientation', 'vertical');
      expect(divider.getBoundingClientRect().height).toBe(rowBox.height);
      expect(divider.getBoundingClientRect().width).toBe(1.5);
    }
  },
};
