import type { Meta, StoryObj } from '@storybook/react-vite';

import { expect } from 'storybook/test';

import { Comment } from '../components';

const longText =
  'Образование играет ключевую роль в развитии общества и индивидуального потенциала. Оно обеспечивает передачу знаний, навыков и культурных ценностей от одного поколения к другому. Система образования формирует основу для личностного роста, профессиональной карьеры и социальной мобильности. В современном мире знания и навыки, полученные через образование, становятся основным ресурсом для экономического развития и инноваций. Качественное образование способствует критическому мышлению, развивает творческие способности и готовит людей к решению сложных задач. Инвестиции в образование — это инвестиции в будущее, которые приносят пользу не только отдельным индивидам, но и всему обществу, способствуя прогрессу и устойчивому развитию.';

const meta = {
  title: 'Comments/Comment',
  component: Comment,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof Comment>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    userName: 'Имя Пользователя',
    date: 'День Месяц Год в Час:Минута',
    text: longText,
    likeCount: 456,
    doubleLikeCount: 38,
    dislikeCount: 234,
    commentCount: 234,
  },
};

/** С фото автора вместо бейджа. */
export const WithAvatar: Story = {
  args: {
    ...Playground.args,
    avatarUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&h=80&q=80',
    avatarAlt: 'Имя Пользователя',
  },
};

export const Interactive: Story = {
  args: {
    ...Playground.args,
    onLikeClick: () => {},
    onDoubleLikeClick: () => {},
    onDislikeClick: () => {},
    onCommentsClick: () => {},
    onReplyClick: () => {},
  },
};

export const Editable: Story = {
  args: {
    ...Playground.args,
    isEditable: true,
    onEditClick: () => {},
  },
};

/**
 * По умолчанию текст обрезан шестью строками, под ним — «(читать дальше)».
 * Клик раскрывает текст и меняет подпись на «(свернуть)».
 */
export const ReadMore: Story = {
  args: {
    ...Playground.args,
    // В широком вьюпорте текст укладывается в шесть строк и обрезки нет —
    // зажимаем ширину до настоящей колонки комментариев.
    style: { maxWidth: 400 },
  },
  play: async ({ canvas, userEvent }) => {
    const toggle = await canvas.findByRole('button', { name: '(читать дальше)' });
    const text = canvas.getByText(longText);

    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(text.scrollHeight).toBeGreaterThan(text.clientHeight + 1);

    await userEvent.click(toggle);

    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(toggle).toHaveAccessibleName('(свернуть)');
    // Раскрыто: обрезки больше нет, вся высота текста на экране.
    await expect(text.scrollHeight).toBeLessThanOrEqual(text.clientHeight + 1);

    await userEvent.click(toggle);

    await expect(toggle).toHaveAccessibleName('(читать дальше)');
    await expect(text.scrollHeight).toBeGreaterThan(text.clientHeight + 1);
  },
};

/** Короткий текст помещается целиком — подписи нет. */
export const Short: Story = {
  args: {
    ...Playground.args,
    text: 'Согласен, тут добавить нечего.',
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: '(читать дальше)' })).toBeNull();
  },
};

/** Без обрезки. */
export const Full: Story = {
  args: {
    ...Playground.args,
    lineClamp: null,
  },
};

export const Clamped: Story = {
  args: {
    ...Playground.args,
    lineClamp: 3,
  },
};

export const WithoutReply: Story = {
  args: {
    ...Playground.args,
    hideReply: true,
  },
};
