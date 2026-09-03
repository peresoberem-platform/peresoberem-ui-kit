import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Pagination } from '../components';

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    page: 5,
    totalPages: 20,
  },
};

export const Interactive: Story = {
  args: { page: 1, totalPages: 12 },
  render: function InteractiveStory(args) {
    const [page, setPage] = useState(args.page);

    return (
      <Pagination {...args} page={page} onPageChange={setPage} />
    );
  },
};

/** Первая и последняя страницы: соответствующая стрелка выключена. */
export const Edges: Story = {
  args: { page: 1, totalPages: 20 },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Pagination {...args} page={1} />
      <Pagination {...args} page={20} />
    </div>
  ),
};

/** Страниц мало — всё помещается без многоточий. */
export const Short: Story = {
  args: {
    page: 2,
    totalPages: 4,
  },
};

/** Разрыв ровно в одну страницу показываем номером, а не многоточием. */
export const SinglePageGap: Story = {
  args: {
    page: 4,
    totalPages: 8,
  },
};
