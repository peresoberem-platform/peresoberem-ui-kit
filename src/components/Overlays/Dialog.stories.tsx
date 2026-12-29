import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';

import { Button, Dialog } from '@peresoberem-platform/ui-kit';

const docs = [
  'isOpen показывает окно. onClose вызывается Escape и щелчком по подложке. При showCloseIcon ещё и кнопкой закрытия.',
  'closeOnEscape и closeOnBackdropClick по умолчанию включены. showCloseIcon по умолчанию выключен.',
  'maxWidth: xs 160, sm 260, md 340 (по умолчанию), lg 440, xl 700, full — ширина окна просмотра.',
  'variant: base — светлая панель и крестик 20px, onboarding — жёлтая панель и крестик 40px.',
  'Body — содержимое. BodyRow — ряд, между соседними рядами 20px.',
  'Footer располагает обычные Button по центру с переносом. Для действий в колонку задайте каждой кнопке width="full".',
].join(' ');

const meta = {
  component: Dialog,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component: docs,
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

const maxWidths = ['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const;

export const Playground: Story = {
  args: {
    isOpen: false,
    onClose: () => undefined,
    variant: 'base',
    maxWidth: 'md',
    showCloseIcon: false,
    closeOnEscape: true,
    closeOnBackdropClick: true,
  },
  argTypes: {
    children: { control: false },
    className: { control: false },
    variant: { control: 'inline-radio', options: ['base', 'onboarding'] },
    maxWidth: { control: 'inline-radio', options: [...maxWidths] },
  },
  render: function DialogExample(args) {
    const [open, setOpen] = useState(args.isOpen);
    const [previousOpen, setPreviousOpen] = useState(args.isOpen);
    if (args.isOpen !== previousOpen) {
      setPreviousOpen(args.isOpen);
      setOpen(args.isOpen);
    }

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog {...args} isOpen={open} onClose={() => { setOpen(false); args.onClose(); }}>
          <Dialog.Body>Текст окна</Dialog.Body>
          <Dialog.Footer>
            <Button color="greyLight">Нет</Button>
            <Button color="yellowLight">Да</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    expect(dialog).toHaveStyle({ width: '340px' });
    expect(screen.queryByRole('button', { name: 'Закрыть' })).toBeNull();
  },
};

async function openFrom(canvas: { getByRole: (role: string, options: { name: string }) => HTMLElement }, userEvent: { click: (element: HTMLElement) => Promise<void> }) {
  expect(screen.queryByRole('dialog')).toBeNull();
  const opener = canvas.getByRole('button', { name: 'Открыть' });
  await userEvent.click(opener);
  const dialog = screen.getByRole('dialog');
  expect(dialog).toBeVisible();
  await waitFor(() => {
    expect(dialog.contains(document.activeElement) || document.activeElement === dialog).toBe(true);
  });
  return { opener, dialog };
}

export const Basic: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Текст окна</Dialog.Body>
          <Dialog.Footer>
            <Button color="greyLight">Нет</Button>
            <Button color="yellowLight">Да</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const { opener, dialog } = await openFrom(canvas, userEvent);
    expect(screen.queryByRole('button', { name: 'Закрыть' })).toBeNull();
    expect(dialog).toHaveStyle({ width: '340px', padding: '20px', backgroundColor: 'rgb(255, 255, 255)' });
    await userEvent.click(screen.getByText('Текст окна'));
    expect(screen.getByRole('dialog')).toBeVisible();
    await userEvent.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);
    await userEvent.tab();
    expect(dialog.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
      expect(opener).toHaveFocus();
    });
  },
};

export const Backdrop: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Щелчок по подложке закрывает окно</Dialog.Body>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    await userEvent.click(screen.getByRole('button', { name: 'Подложка' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
};

export const EscapeStays: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog closeOnEscape={false} isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Escape не закрывает</Dialog.Body>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeVisible();
  },
};

export const BackdropStays: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog closeOnBackdropClick={false} isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Подложка не закрывает</Dialog.Body>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    await userEvent.click(screen.getByRole('button', { name: 'Подложка' }));
    expect(screen.getByRole('dialog')).toBeVisible();
  },
};

export const Onboarding: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog variant="onboarding" maxWidth="lg" showCloseIcon isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Жёлтая панель</Dialog.Body>
          <Dialog.Footer>
            <Button color="black" secondaryColor="white">Нет</Button>
            <Button color="white">Ок</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    expect(dialog).toHaveStyle({
      backgroundColor: 'rgb(252, 215, 87)',
      padding: '60px 40px 20px',
      width: '440px',
    });
    const close = screen.getByRole('button', { name: 'Закрыть' });
    const dialogRect = dialog.getBoundingClientRect();
    const closeRect = close.getBoundingClientRect();
    expect(Math.abs(closeRect.top - dialogRect.top)).toBeLessThan(1);
    expect(Math.abs(closeRect.right - dialogRect.right)).toBeLessThan(1);
    expect(closeRect.width).toBe(40);
    expect(closeRect.height).toBe(40);
    expect(close).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)', borderTopWidth: '0px' });
  },
};

export const Parts: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog maxWidth="lg" isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>
            <Dialog.BodyRow>Первый ряд</Dialog.BodyRow>
            <Dialog.BodyRow>Второй ряд</Dialog.BodyRow>
          </Dialog.Body>
          <Dialog.Footer>
            <Button color="greyLight">Нет</Button>
            <Button color="yellowLight">Да</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    const first = screen.getByText('Первый ряд');
    const second = screen.getByText('Второй ряд');
    expect(getComputedStyle(first.parentElement!).gap).toBe('20px');
    expect(second.offsetTop - first.offsetTop - first.offsetHeight).toBe(20);
    const no = screen.getByRole('button', { name: 'Нет' });
    const yes = screen.getByRole('button', { name: 'Да' });
    expect(no.offsetTop).toBe(yes.offsetTop);
    const footer = no.parentElement!.getBoundingClientRect();
    const leftSpace = no.getBoundingClientRect().left - footer.left;
    const rightSpace = footer.right - yes.getBoundingClientRect().right;
    expect(Math.abs(leftSpace - rightSpace)).toBeLessThan(1);
    expect(screen.queryByRole('button', { name: 'Закрыть' })).toBeNull();
  },
};

export const Close: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog showCloseIcon isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Крестик в правом верхнем углу</Dialog.Body>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    const close = screen.getByRole('button', { name: 'Закрыть' });
    const dialogRect = dialog.getBoundingClientRect();
    const closeRect = close.getBoundingClientRect();
    expect(Math.abs(closeRect.top - dialogRect.top)).toBeLessThan(1);
    expect(Math.abs(closeRect.right - dialogRect.right)).toBeLessThan(1);
    expect(closeRect.width).toBe(20);
    expect(closeRect.height).toBe(20);
    expect(close).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)', borderTopWidth: '0px' });
    await userEvent.click(close);
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
};

export const AnswerButtons: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog maxWidth="sm" isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Выберите действие</Dialog.Body>
          <Dialog.Footer>
            <Button size="xl" uppercase secondaryColor="black" color="yellowLight">Да</Button>
            <Button size="xl" uppercase secondaryColor="black" color="greyLight">Нет</Button>
            <Button size="xl" uppercase secondaryColor="black" color="blueLight">Пройти</Button>
            <Button disabled disabledVariant="outline" stroke>Закрыто</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    expect(screen.getByRole('button', { name: 'Да' })).toHaveStyle({ backgroundColor: 'rgb(255, 242, 203)' });
    expect(screen.getByRole('button', { name: 'Нет' })).toHaveStyle({ backgroundColor: 'rgb(230, 230, 230)' });
    expect(screen.getByRole('button', { name: 'Пройти' })).toHaveStyle({ backgroundColor: 'rgb(183, 234, 255)' });
    const locked = screen.getByRole('button', { name: 'Закрыто' });
    expect(locked).toBeDisabled();
    expect(locked.offsetTop).toBeGreaterThan(screen.getByRole('button', { name: 'Да' }).offsetTop);
  },
};

export const OnboardingButtons: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog variant="onboarding" isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Footer>
            <Button color="white" secondaryColor="black" uppercase size="xl">Да</Button>
            <Button color="black" secondaryColor="white" uppercase size="xl">Нет</Button>
            <Button color="grey" secondaryColor="white" uppercase size="xl">Пройти</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    expect(screen.getByRole('button', { name: 'Нет' })).toHaveStyle({ backgroundColor: 'rgb(16, 24, 32)', color: 'rgb(255, 255, 255)' });
    expect(screen.getByRole('button', { name: 'Пройти' })).toHaveStyle({ backgroundColor: 'rgb(136, 135, 135)' });
  },
};

export const StackedActions: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog maxWidth="sm" showCloseIcon isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>
            <Dialog.BodyRow>Поздравляю! Вы создали минимальное количество контента и теперь можете опубликовать кейс, добавить решение или продолжить дополнять.</Dialog.BodyRow>
            <Dialog.BodyRow><DialogPrimitive.Title className="font-bold">Что выбираете?</DialogPrimitive.Title></Dialog.BodyRow>
          </Dialog.Body>
          <Dialog.Footer>
            <Button width="full" weight="medium" secondaryColor="black" color="yellow" uppercase radius="small">Опубликовать проблему</Button>
            <Button width="full" weight="medium" secondaryColor="black" color="blue" uppercase radius="small">Добавить решение</Button>
            <Button width="full" weight="medium" secondaryColor="black" color="greyLight" uppercase radius="small">Продолжить</Button>
          </Dialog.Footer>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    expect(dialog.offsetWidth).toBe(260);
    const actions = ['Опубликовать проблему', 'Добавить решение', 'Продолжить']
      .map(name => screen.getByRole('button', { name }));
    for (const [index, action] of actions.entries()) {
      expect(action.offsetWidth).toBe(220);
      if (index > 0) {
        const previous = actions[index - 1];
        expect(action.offsetTop - previous.offsetTop - previous.offsetHeight).toBe(10);
      }
    }
  },
};

export const Widths: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: function DialogExample() {
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Открыть</Button>
        <Dialog maxWidth="xs" isOpen={open} onClose={() => setOpen(false)}>
          <Dialog.Body>Узкое</Dialog.Body>
        </Dialog>
      </>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    const expected = Math.min(160, window.innerWidth);
    expect(dialog.offsetWidth).toBe(expected);
  },
};
