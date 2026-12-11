import { useState, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen } from 'storybook/test';

import { Button, Dialog, PrincepsButton, type DialogProps } from '../index';

const docs = [
  'isOpen показывает окно. onClose вызывается Escape и щелчком по подложке. При showCloseIcon ещё и кнопкой закрытия.',
  'closeOnEscape и closeOnBackdropClick по умолчанию включены. showCloseIcon по умолчанию выключен.',
  'maxWidth: xs 160, sm 260, md 340 (по умолчанию), lg 440, xl 700, full — ширина окна просмотра.',
  'variant: base — светлая панель и крестик 20px, onboarding — жёлтая панель и крестик 40px.',
  'Body — содержимое. BodyRow — ряд, между соседними рядами 20px.',
  'Footer собирает Dialog.Button или PrincepsButton.',
  'Dialog.Button: variant confirm (по умолчанию), cancel, skip; size lg 40px / 24, md 40px / 18, sm 30px / 15; disabled по умолчанию выключен. Палитра следует variant окна.',
].join(' ');

function OpenDialog({
  label = 'Открыть',
  children,
  ...props
}: Omit<DialogProps, 'isOpen' | 'onClose'> & { label?: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>{label}</Button>
      <Dialog isOpen={open} onClose={() => setOpen(false)} {...props}>
        {children}
      </Dialog>
    </>
  );
}

const meta = {
  title: 'Overlays/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: docs,
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

const maxWidths = ['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const;

function PlaygroundDialog({ isOpen, onClose, children, ...props }: DialogProps) {
  const [open, setOpen] = useState(isOpen);
  const [seenOpen, setSeenOpen] = useState(isOpen);

  if (isOpen !== seenOpen) {
    setSeenOpen(isOpen);
    setOpen(isOpen);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Открыть</Button>
      <Dialog
        {...props}
        isOpen={open}
        onClose={() => {
          setOpen(false);
          onClose();
        }}
      >
        {children}
      </Dialog>
    </>
  );
}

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
  render: (args) => (
    <PlaygroundDialog {...args}>
      <Dialog.Body>Текст окна</Dialog.Body>
      <Dialog.Footer>
        <Dialog.Button variant="cancel">Нет</Dialog.Button>
        <Dialog.Button>Да</Dialog.Button>
      </Dialog.Footer>
    </PlaygroundDialog>
  ),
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
  expect(dialog.contains(document.activeElement) || document.activeElement === dialog).toBe(true);
  return { opener, dialog };
}

export const Basic: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog>
      <Dialog.Body>Текст окна</Dialog.Body>
      <Dialog.Footer>
        <Dialog.Button variant="cancel">Нет</Dialog.Button>
        <Dialog.Button>Да</Dialog.Button>
      </Dialog.Footer>
    </OpenDialog>
  ),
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
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(opener);
  },
};

export const Backdrop: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog>
      <Dialog.Body>Щелчок по подложке закрывает окно</Dialog.Body>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    await userEvent.click(screen.getByRole('button', { name: 'Подложка' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  },
};

export const EscapeStays: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog closeOnEscape={false}>
      <Dialog.Body>Escape не закрывает</Dialog.Body>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('dialog')).toBeVisible();
  },
};

export const BackdropStays: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog closeOnBackdropClick={false}>
      <Dialog.Body>Подложка не закрывает</Dialog.Body>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    await userEvent.click(screen.getByRole('button', { name: 'Подложка' }));
    expect(screen.getByRole('dialog')).toBeVisible();
  },
};

export const Onboarding: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog variant="onboarding" maxWidth="lg" showCloseIcon>
      <Dialog.Body>Жёлтая панель</Dialog.Body>
      <Dialog.Footer>
        <Dialog.Button variant="cancel">Нет</Dialog.Button>
        <Dialog.Button>Ок</Dialog.Button>
      </Dialog.Footer>
    </OpenDialog>
  ),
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
    expect(close).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
  },
};

export const Parts: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog maxWidth="lg">
      <Dialog.Body>
        <Dialog.BodyRow>Первый ряд</Dialog.BodyRow>
        <Dialog.BodyRow>Второй ряд</Dialog.BodyRow>
      </Dialog.Body>
      <Dialog.Footer>
        <Dialog.Button variant="cancel">Нет</Dialog.Button>
        <Dialog.Button>Да</Dialog.Button>
      </Dialog.Footer>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    const first = screen.getByText('Первый ряд');
    const second = screen.getByText('Второй ряд');
    expect(getComputedStyle(first.parentElement!).gap).toBe('20px');
    expect(second.offsetTop - first.offsetTop - first.offsetHeight).toBe(20);
    const no = screen.getByRole('button', { name: 'Нет' });
    const yes = screen.getByRole('button', { name: 'Да' });
    expect(no.offsetTop).toBe(yes.offsetTop);
    expect(screen.queryByRole('button', { name: 'Закрыть' })).toBeNull();
  },
};

export const Close: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog showCloseIcon>
      <Dialog.Body>Крестик в правом верхнем углу</Dialog.Body>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    const close = screen.getByRole('button', { name: 'Закрыть' });
    const dialogRect = dialog.getBoundingClientRect();
    const closeRect = close.getBoundingClientRect();
    expect(Math.abs(closeRect.top - dialogRect.top)).toBeLessThan(1);
    expect(Math.abs(closeRect.right - dialogRect.right)).toBeLessThan(1);
    expect(closeRect.width).toBe(20);
    expect(closeRect.height).toBe(20);
    expect(close).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' });
    await userEvent.click(close);
    expect(screen.queryByRole('dialog')).toBeNull();
  },
};

export const AnswerButtons: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <>
      <Dialog.Button>Вне</Dialog.Button>
      <OpenDialog label="Открыть">
        <Dialog.Body>Палитра</Dialog.Body>
        <Dialog.Footer>
          <Dialog.Button variant="confirm" size="lg">Да</Dialog.Button>
          <Dialog.Button variant="cancel" size="md">Нет</Dialog.Button>
          <Dialog.Button variant="skip" size="sm">Пройти</Dialog.Button>
          <Dialog.Button disabled>Закрыто</Dialog.Button>
        </Dialog.Footer>
      </OpenDialog>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    const outside = canvas.getByRole('button', { name: 'Вне' });
    expect(outside).toHaveStyle({ height: '40px', fontSize: '18px', backgroundColor: 'rgb(255, 242, 203)' });
    expect(getComputedStyle(outside).textTransform).toBe('uppercase');

    await userEvent.click(canvas.getByRole('button', { name: 'Открыть' }));
    expect(screen.getByRole('button', { name: 'Да' })).toHaveStyle({ height: '40px', fontSize: '24px', backgroundColor: 'rgb(255, 242, 203)' });
    expect(screen.getByRole('button', { name: 'Нет' })).toHaveStyle({ height: '40px', fontSize: '18px', backgroundColor: 'rgb(230, 230, 230)' });
    expect(screen.getByRole('button', { name: 'Пройти' })).toHaveStyle({ height: '30px', fontSize: '15px', backgroundColor: 'rgb(183, 234, 255)' });
    const locked = screen.getByRole('button', { name: 'Закрыто' });
    expect(locked).toBeDisabled();
    expect(locked).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)', color: 'rgb(136, 135, 135)' });
  },
};

export const OnboardingButtons: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog variant="onboarding">
      <Dialog.Footer>
        <Dialog.Button>Да</Dialog.Button>
        <Dialog.Button variant="cancel">Нет</Dialog.Button>
        <Dialog.Button variant="skip">Пройти</Dialog.Button>
        <Dialog.Button disabled>Закрыто</Dialog.Button>
      </Dialog.Footer>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await openFrom(canvas, userEvent);
    expect(screen.getByRole('button', { name: 'Да' })).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)', color: 'rgb(16, 24, 32)' });
    expect(screen.getByRole('button', { name: 'Нет' })).toHaveStyle({ backgroundColor: 'rgb(16, 24, 32)', color: 'rgb(255, 255, 255)' });
    expect(screen.getByRole('button', { name: 'Пройти' })).toHaveStyle({ backgroundColor: 'rgb(136, 135, 135)', color: 'rgb(255, 255, 255)' });
    expect(screen.getByRole('button', { name: 'Закрыто' })).toHaveStyle({
      backgroundColor: 'rgba(0, 0, 0, 0)',
      color: 'rgb(255, 255, 255)',
      borderColor: 'rgb(255, 255, 255)',
    });
  },
};

export const Princeps: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog maxWidth="sm" showCloseIcon>
      <Dialog.Body>
        <Dialog.BodyRow>
          Поздравляю! Вы создали минимальное количество контента и теперь можете опубликовать кейс, добавить решение или продолжить дополнять.
        </Dialog.BodyRow>
        <Dialog.BodyRow>Что выбираете?</Dialog.BodyRow>
      </Dialog.Body>
      <Dialog.Footer>
        <PrincepsButton variant="main">Опубликовать проблему</PrincepsButton>
        <PrincepsButton variant="solution">Добавить решение</PrincepsButton>
        <PrincepsButton variant="attribute">Продолжить</PrincepsButton>
      </Dialog.Footer>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    if (!import.meta.env.VITEST) return;
    const { page } = await import('vitest/browser');
    await page.viewport(600, 800);
    const panel = dialog.getBoundingClientRect();
    expect(dialog.offsetWidth).toBe(260);
    const names = ['Опубликовать проблему', 'Добавить решение', 'Продолжить'];
    const buttons = names.map((name) => screen.getByRole('button', { name }));
    buttons.forEach((button, index) => {
      const rect = button.getBoundingClientRect();
      expect(rect.left).toBeGreaterThanOrEqual(panel.left - 1);
      expect(rect.right).toBeLessThanOrEqual(panel.right + 1);
      if (index > 0) {
        expect(button.offsetTop).toBe(buttons[index - 1].offsetTop + buttons[index - 1].offsetHeight + 10);
      }
    });
    await page.viewport(1280, 800);
  },
};

export const Widths: Story = {
  args: { isOpen: false, onClose: () => undefined },
  render: () => (
    <OpenDialog label="Открыть" maxWidth="xs">
      <Dialog.Body>Узкое</Dialog.Body>
    </OpenDialog>
  ),
  play: async ({ canvas, userEvent }) => {
    const { dialog } = await openFrom(canvas, userEvent);
    const expected = Math.min(160, window.innerWidth);
    expect(dialog.offsetWidth).toBe(expected);
  },
};
