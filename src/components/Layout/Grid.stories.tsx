import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Grid, GridItem } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Grid,
  tags: ['autodocs', 'beta'],
  parameters: { docs: { source: { type: 'dynamic' }, description: { component: 'Grid задаёт колонки, строки и области через templateColumns, templateRows и templateAreas. autoColumns, autoRows и autoFlow управляют автоматическим размещением. column и row размещают сам контейнер. По умолчанию display равен grid, inline включает inline-grid. gap, rowGap и columnGap принимают шаги по 5px или CSS-длину. Адаптивные значения принимают объект { base, md, lg, xl } или массив в том же порядке. Пропущенный порог сохраняет предыдущее значение.' } } },
  args: { templateColumns: '240px 1fr', templateAreas: '"filters results"', autoRows: '40px', inline: true, style: { width: 640 } },
  render: args => (
    <Grid {...args}><GridItem area="filters">Фильтры</GridItem><GridItem area="results">Результаты</GridItem></Grid>
  ),
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const item = canvas.getByText('Результаты');
    await expect(item).toHaveStyle({ gridArea: 'results' });
    await expect(item.parentElement!).toHaveStyle({ display: 'inline-grid', gridTemplateColumns: '240px 400px', gridAutoRows: '40px' });
  },
};
