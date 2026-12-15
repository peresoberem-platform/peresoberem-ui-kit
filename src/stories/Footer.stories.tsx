import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactElement, ReactNode } from 'react';
import { expect, type within } from 'storybook/test';

import { Footer } from '../index';

const TelegramGlyph = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M18.5 2.3 2 8.6c-1 .4-1 1.3 0 1.6l4 1.2 1.6 4.8c.2.5.4.6.8.6l2.3-2.2 4 3c.7.4 1.2.2 1.4-.7l2.6-12c.2-1-.4-1.5-1.2-1.1Z" fill="currentColor" />
  </svg>
);

const XGlyph = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M13.9 1h2.6l-5.7 6.5 6.7 8.9h-5.2l-4.1-5.4-4.7 5.4H1l6.1-7-6.4-8.4h5.4l3.7 4.9L13.9 1Zm-.9 13.8h1.4L5.1 2.4H3.6l9.4 12.4Z" fill="currentColor" />
  </svg>
);

/**
 * Пример того, что приложение передаёт в `socials`: ссылка со своей плашкой.
 * Кит её не рисует — он отвечает только за раскладку.
 */
const SocialLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 40,
      height: 40,
      borderRadius: 10,
      background: 'var(--color-general-emerald)',
      color: 'var(--color-general-white)',
    }}
  >
    {children}
  </a>
);

const meta = {
  title: 'Navigation/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs', 'deprecated'],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

const args = {
  menu: [
    { label: 'О проекте', href: '#about' },
    { label: 'Правила', href: '#rules' },
    { label: 'FAQ', href: '#faq' },
  ],
  links: [
    {
      label: 'Вопросы по модерации:',
      value: 'community@peresoberem.org',
      href: 'mailto:community@peresoberem.org',
    },
    {
      label: 'Для СМИ и партнеров:',
      value: 'info@peresoberem.org',
      href: 'mailto:info@peresoberem.org',
    },
    {
      label: 'Присоединиться к сообществу:',
      value: 't.me/KMperesoberem',
      href: 'https://t.me/KMperesoberem',
    },
  ],
  socials: [
    <SocialLink key="tg" href="https://t.me/KMperesoberem" label="Telegram">
      <TelegramGlyph />
    </SocialLink>,
    <SocialLink key="x" href="https://x.com/peresoberem" label="X">
      <XGlyph />
    </SocialLink>,
  ],
  copyright:
    '© 2025 Пересоберём. Текст доступен по лицензии Creative Commons «С указанием авторства — С сохранением условий» (CC BY-SA); в отдельных случаях могут действовать дополнительные условия. Подробнее см. Условия использования',
  politicsHref: '#privacy',
};

export const Playground: Story = {
  args,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('navigation', { name: 'Разделы сайта' })).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Telegram' })).toBeVisible();
    await expect(
      canvas.getByRole('link', { name: 'Политика конфиденциальности' }),
    ).toBeVisible();
  },
};

const boxOf = (canvas: ReturnType<typeof within>, name: string) =>
  (canvas.getByRole('link', { name }).closest('ul') as HTMLElement).getBoundingClientRect();

const widthDecorator = (width: number) => (Story: () => ReactElement) => (
  <div style={{ width }}>
    <Story />
  </div>
);

/** Мобильная ширина: одна колонка, соцсети под ссылками. */
export const Mobile: Story = {
  args,
  decorators: [widthDecorator(420)],
  play: async ({ canvas }) => {
    const links = canvas.getByText('Вопросы по модерации:').closest('ul') as HTMLElement;
    const socials = boxOf(canvas, 'Telegram');

    await expect(socials.top).toBeGreaterThan(links.getBoundingClientRect().top);
    await expect(Math.round(socials.left)).toBe(
      Math.round(links.getBoundingClientRect().left),
    );
  },
};

/** Планшет: меню и ссылки в две колонки, соцсети под ними. */
export const Tablet: Story = {
  args,
  decorators: [widthDecorator(900)],
  play: async ({ canvas }) => {
    const menu = canvas.getByRole('navigation').getBoundingClientRect();
    const links = canvas.getByText('Вопросы по модерации:').closest('ul') as HTMLElement;
    const socials = boxOf(canvas, 'Telegram');

    await expect(links.getBoundingClientRect().left).toBeGreaterThan(menu.left);
    await expect(Math.round(links.getBoundingClientRect().top)).toBe(Math.round(menu.top));
    await expect(socials.top).toBeGreaterThan(menu.bottom);
  },
};

/** Десктоп: соцсети уходят вправо, в одну строку с меню. */
export const Desktop: Story = {
  args,
  decorators: [widthDecorator(1400)],
  play: async ({ canvas }) => {
    const links = canvas.getByText('Вопросы по модерации:').closest('ul') as HTMLElement;
    const socials = boxOf(canvas, 'Telegram');
    const politics = canvas
      .getByRole('link', { name: 'Политика конфиденциальности' })
      .getBoundingClientRect();
    const copyright = canvas.getByText(/Пересоберём/).getBoundingClientRect();

    await expect(socials.left).toBeGreaterThan(links.getBoundingClientRect().right);
    await expect(politics.left).toBeGreaterThan(copyright.left);
  },
};

export const Minimal: Story = {
  args: { menu: args.menu, links: args.links, copyright: args.copyright },
};
