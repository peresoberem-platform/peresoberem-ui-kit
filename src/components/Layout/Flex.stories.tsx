import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Flex } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Flex,
  tags: ['autodocs', 'beta'],
  parameters: { docs: { source: { type: 'dynamic' }, description: { component: 'Flex по умолчанию выстраивает детей в ряд. direction, wrap, align и justify задают направление, перенос и выравнивание, inline включает строчный режим. basis, grow и shrink задают размер самого flex-элемента. Доступны полные CSS-имена. gap, rowGap и columnGap принимают шаги по 5px или CSS-длину. Адаптивные значения принимают объект { base, md, lg, xl } или массив в том же порядке. Пропущенный порог сохраняет предыдущее значение.' } } },
  args: { direction: { base: 'column', md: 'row' }, inline: true, align: 'center', justify: 'space-between', wrap: 'wrap', gap: 2, rowGap: '1rem' },
  render: args => (
    <Flex {...args}><span>Фильтры</span><span>Сортировка</span></Flex>
  ),
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    const element = canvas.getByText('Фильтры').parentElement!;
    await expect(element).toHaveStyle({ display: 'inline-flex', flexWrap: 'wrap', columnGap: '10px', alignItems: 'center' });
    await expect(getComputedStyle(element).flexDirection).toBe(window.innerWidth >= 768 ? 'row' : 'column');
  },
};
