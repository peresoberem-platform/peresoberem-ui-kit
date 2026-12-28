import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Grid, GridItem } from '@peresoberem-platform/ui-kit';

const meta = {
  component: GridItem,
  tags: ['autodocs', 'beta'],
  parameters: { docs: { source: { type: 'dynamic' }, description: { component: 'GridItem по умолчанию занимает свободную ячейку. colSpan и rowSpan задают число треков, colStart, colEnd, rowStart и rowEnd — линии, area — именованную область. alignSelf и justifySelf выравнивают содержимое ячейки по двум осям. Адаптивные значения принимают объект { base, md, lg, xl } или массив в том же порядке. Пропущенный порог сохраняет предыдущее значение.' } } },
  args: { colStart: 2, colSpan: { base: 1, md: 2 } },
  render: args => (
    <Grid templateColumns="repeat(4, 1fr)" gap={2}><GridItem {...args}>Главная новость</GridItem></Grid>
  ),
} satisfies Meta<typeof GridItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const item = canvas.getByText('Главная новость');
    await expect(item).toHaveStyle({ gridColumnStart: '2', gridColumnEnd: window.innerWidth >= 768 ? 'span 2' : 'span 1' });
  },
};
