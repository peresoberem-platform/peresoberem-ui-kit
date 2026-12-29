import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, screen, waitFor } from 'storybook/test';

import { AchievementCard, formatDateTime } from '../../index';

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
  component: AchievementCard,
  parameters: {
    layout: 'padded',
    docs: { description: { component: docs } },
  },
  tags: ['autodocs', 'deprecated'],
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
    const date = canvas.getByText(formatDateTime(receivedAt));
    const dateStyle = getComputedStyle(date);
    await expect(date.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      Number.parseFloat(dateStyle.lineHeight),
    );
    await expect(dateStyle.textBoxTrim).not.toBe('trim-both');
    await expect(media.getBoundingClientRect().width).toBe(160);
    await expect(media.getBoundingClientRect().height).toBe(160);
    await expect(getComputedStyle(media).borderRadius).toBe('0px');
    await expect(canvas.getByText(formatDateTime(receivedAt))).toBeVisible();
    await expect(canvas.queryByText(description)).toBeNull();
    await expect(card.querySelector('svg')).toBeNull();
  },
};

export const Unreceived: Story = {
  play: async ({ canvas }) => {
    const card = canvas.getByRole('button');
    const copy = canvas.getByText(description);
    const imageBox = card.querySelector('img')?.getBoundingClientRect();

    await expect(copy).toBeVisible();
    await expect(getComputedStyle(copy).webkitLineClamp).toBe('3');
    const lineHeight = Number.parseFloat(getComputedStyle(copy).lineHeight);
    await expect(copy.clientHeight).toBe(3 * lineHeight);
    await expect(copy.getBoundingClientRect().bottom).toBeLessThanOrEqual(card.getBoundingClientRect().bottom);
    await expect(card.getBoundingClientRect().height).toBe(260);
    await expect(imageBox?.width).toBe(160);
    await expect(imageBox?.height).toBe(160);
    await expect(canvas.queryByText(/апреля/)).toBeNull();
  },
};

export const New: Story = {
  args: { receivedAt, isNew: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button').querySelector('svg')).toBeTruthy();
  },
};

export const Open: Story = {
  parameters: { docs: { disable: true } },
  args: { receivedAt, open: true },
  play: async () => {
    const dialog = screen.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getBoundingClientRect().width).toBe(340);
    await expect(screen.getByRole('dialog')).toBeVisible();
  },
};

export const Close: Story = {
  parameters: { docs: { disable: true } },
  args: { receivedAt, open: true },
  render: function CloseStory(args) {
    const [open, setOpen] = useState(true);
    return (
      <AchievementCard
        {...args}
        open={open}
        onOpenChange={(next) => {
          args.onOpenChange?.(next);
          setOpen(next);
        }}
      />
    );
  },
  play: async ({ userEvent, args }) => {
    await expect(screen.getByRole('dialog')).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'Закрыть' }));
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
};

export const OpenFromClick: Story = {
  args: { receivedAt, open: false },
  render: function OpenFromClickStory(args) {
    const [open, setOpen] = useState(false);
    return (
      <AchievementCard
        {...args}
        open={open}
        onOpenChange={(next) => {
          args.onOpenChange?.(next);
          setOpen(next);
        }}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(screen.queryByRole('dialog')).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: /название Ачивки/ }));
    await expect(screen.getByRole('dialog')).toBeVisible();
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
