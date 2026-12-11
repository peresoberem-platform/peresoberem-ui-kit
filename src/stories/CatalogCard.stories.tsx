import type { Meta, StoryObj } from '@storybook/react-vite';

import { CatalogCard } from '../index';

const meta = {
  title: 'Cards/CatalogCard',
  component: CatalogCard,
  parameters: { layout: 'centered' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    avatarVariant: { control: 'radio', options: ['default', 'expert'] },
  },
} satisfies Meta<typeof CatalogCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: {
    userName: 'Имя пользователя',
    title: 'Опубликовать проблему и проблему',
    likeCount: 456,
    commentCount: 234,
    hasMoreReactions: true,
  },
};

export const Interactive: Story = {
  args: {
    ...Main.args,
    onLikeClick: () => {},
    onCommentsClick: () => {},
    onActionClick: () => {},
  },
};

export const ShortTitle: Story = {
  args: {
    ...Main.args,
    title: 'Проблема дворов',
    hasMoreReactions: false,
  },
};

export const Grid: Story = {
  args: Main.args,
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 160px)', gap: 10 }}>
      <CatalogCard {...args} />
      <CatalogCard {...args} title="Проблема дворов" hasMoreReactions={false} />
      <CatalogCard {...args} title="Очень длинный заголовок карточки каталога, который не влезает" titleLineClamp={3} />
    </div>
  ),
};
