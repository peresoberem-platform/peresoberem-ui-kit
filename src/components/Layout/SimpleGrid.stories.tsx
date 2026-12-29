import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { SimpleGrid } from '@peresoberem-platform/ui-kit';

const meta = {
  component: SimpleGrid,
  tags: ['autodocs', 'beta'],
  parameters: { docs: { source: { type: 'dynamic' }, description: { component: 'SimpleGrid раскладывает детей в равные колонки. columns задаёт их число, minChildWidth подбирает его по ширине контейнера и имеет приоритет. По умолчанию работает автоматическое размещение Grid. Доступны параметры Grid. Числовые gap, rowGap, columnGap и minChildWidth измеряются шагами по 5px. Адаптивные значения принимают объект { base, md, lg, xl } или массив в том же порядке. Пропущенный порог сохраняет предыдущее значение.' } } },
  args: { columns: [1, 2, null, 4], gap: 2 },
  render: args => (
    <SimpleGrid {...args}><span>Математика</span><span>Биология</span><span>История</span></SimpleGrid>
  ),
} satisfies Meta<typeof SimpleGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const grid = canvas.getByText('Математика').parentElement!;
    const columns = getComputedStyle(grid).gridTemplateColumns.split(' ');
    await expect(columns).toHaveLength(window.innerWidth >= 1440 ? 4 : window.innerWidth >= 768 ? 2 : 1);
  },
};

export const AutoFit: Story = {
  args: { minChildWidth: '200px', style: { width: 410 } },
  play: async ({ canvas }) => {
    const grid = canvas.getByText('Математика').parentElement!;
    await expect(grid).toHaveStyle({ gridTemplateColumns: '200px 200px' });
  },
};
