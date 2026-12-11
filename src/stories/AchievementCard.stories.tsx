import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen } from 'storybook/test';

import { AchievementCard, formatReceivedAt } from '../index';

const image =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=340&h=340&q=80';

const receivedAt = '2026-04-11T09:00:00Z';
const description = 'Какой-то текст про ачивку, например как её получить';

const docs = [
  'src — картинка. title — название. description — короткое описание.',
  'receivedAt — момент получения (Date или ISO в UTC). Под заголовком списка показывается дата в локальном поясе: день, месяц, год, «в», часы и минуты. Без receivedAt карточка не получена: картинка приглушена, под заголовком description.',
  'isNew добавляет колокольчик в правый верхний угол.',
  'Без open клик открывает окно Dialog шириной md (340px) и вызывает onClick. Если open передан, клик вызывает onClick и onOpenChange(true), а окно остаётся в состоянии open.',
  'Длинный title обрезается многоточием после двух строк, description — после трёх. Карточка 160×260, картинка 160×160 на бежевой подложке без скругления.',
].join(' ');

const meta = {
  title: 'Cards/AchievementCard',
  component: AchievementCard,
  parameters: {
    layout: 'padded',
    docs: { description: { component: docs } },
  },
  tags: ['autodocs, beta'],
  args: {
    title: 'название Ачивки две строчки',
    src: image,
    description,
    onClick: fn(),
    onOpenChange: fn(),
  },
} satisfies Meta<typeof AchievementCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Received: Story = {
  args: { receivedAt },
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button');
    const box = card.getBoundingClientRect();

    await expect(box.width).toBe(160);
    const media = card.querySelector('img')?.parentElement as HTMLElement;

    const title = card.querySelector('span:nth-of-type(2)') as HTMLElement;
    const titleStyle = getComputedStyle(title);

    await expect(box.height).toBe(260);
    await expect(getComputedStyle(card).marginTop).toBe('10px');
    await expect(title.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      Number.parseFloat(titleStyle.lineHeight),
    );
    const date = canvas.getByText(formatReceivedAt(receivedAt));
    const dateStyle = getComputedStyle(date);
    await expect(date.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      Number.parseFloat(dateStyle.lineHeight),
    );
    await expect(dateStyle.textBoxTrim).not.toBe('trim-both');
    await expect(media.getBoundingClientRect().width).toBe(160);
    await expect(media.getBoundingClientRect().height).toBe(160);
    await expect(getComputedStyle(media).borderRadius).toBe('0px');
    await expect(canvas.getByText(formatReceivedAt(receivedAt))).toBeVisible();
    await expect(canvas.queryByText(description)).toBeNull();
    await expect(card.querySelector('svg')).toBeNull();
  },
};

export const Unreceived: Story = {
  play: async ({ canvas }) => {
    const copy = canvas.getByText(description);

    await expect(copy).toBeVisible();
    await expect(copy.clientHeight).toBeGreaterThanOrEqual(40);
    await expect(copy.clientHeight).toBeLessThanOrEqual(52);
    await expect(canvas.queryByText(/апреля/)).toBeNull();
  },
};

export const New: Story = {
  args: { receivedAt, isNew: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button').querySelector('svg')).toBeTruthy();
  },
};

export const Click: Story = {
  args: { receivedAt },
  play: async ({ canvas, userEvent, args }) => {
    await expect(screen.queryByRole('dialog')).toBeNull();
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalled();

    const dialog = screen.getByRole('dialog');
    await expect(dialog.getBoundingClientRect().width).toBe(340);
    await expect(dialog).toHaveTextContent(description);
  },
};

export const ControlledClosed: Story = {
  args: { receivedAt, open: false },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(args.onClick).toHaveBeenCalled();
    await expect(args.onOpenChange).toHaveBeenCalledWith(true);
    await expect(screen.queryByRole('dialog')).toBeNull();
  },
};

export const LongText: Story = {
  args: {
    title: 'очень длинное название ачивки которое не помещается в две строчки карточки',
    description:
      'Очень длинное описание того, как получить ачивку, если текст не помещается в отведённые строки и не должен растягивать карточку дальше макета',
  },
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button');
    const title = card.querySelector('span:nth-of-type(2)') as HTMLElement;
    const copy = canvas.getByText(/Очень длинное описание/);

    await expect(card.getBoundingClientRect().height).toBe(260);
    await expect(getComputedStyle(card).overflowY).not.toBe('hidden');
    await expect(getComputedStyle(title).webkitLineClamp).toBe('2');
    await expect(getComputedStyle(copy).webkitLineClamp).toBe('3');
  },
};
