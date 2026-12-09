import type { Meta, StoryObj } from '@storybook/react-vite';

import { ModalWindow } from '../index';

const modalWindowPresets = {
  oneText: {
    text: (
      <>
        Уверены ли вы
        <br />
        в том, что хотите совершить это действие?
      </>
    ),
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  textWithTitle: {
    text: (
      <>
        Уверены ли вы
        <br />
        в том, что хотите изменить конкретную вещь
      </>
    ),
    title: 'Проблема дворов',
    suffix: '?',
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  textWithLink: {
    text: (
      <>
        Уверены ли вы
        <br />
        в том, что хотите что-то сделать с ссылкой
      </>
    ),
    link: {
      href: 'https://mi.peresoberem.org/#/problems/3/#attr5',
    },
    suffix: '?',
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  ok: {
    text: 'У вас что-то случилось',
    buttons: [{ label: 'Ок', variant: 'ok' as const }],
  },
  choose: {
    text: 'Вам нравится действие А или действие Б?',
    buttonsWrap: true,
    buttons: [
      { label: 'Действие А', variant: 'skip' as const },
      { label: 'Действие Б', variant: 'ok' as const },
    ],
  },
  threeText: {
    text: 'Хотите ли с вещью',
    title: 'Проблема дворов',
    textAfter: 'что-нибудь сделать?',
    buttons: [
      { label: 'Нет', variant: 'no' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
  imperative: {
    text: 'Возьмите элемент',
    title: 'Проблема дворов',
    textAfter: 'И сделайте с ним что-нибудь',
    buttons: [
      { label: 'Пройти', variant: 'skip' as const },
      { label: 'Да', variant: 'ok' as const },
    ],
  },
} as const;

const meta = {
  title: 'Modals/ModalWindow',
  component: ModalWindow,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Ширина по viewport: **160px** (мобилка) → **260px** (≥768px) → **340px** (≥1280px). Меняйте размер окна Storybook, чтобы увидеть переключение.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ModalWindow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: modalWindowPresets.oneText,
};

export const OneText: Story = {
  args: modalWindowPresets.oneText,
};

export const TextWithTitle: Story = {
  args: modalWindowPresets.textWithTitle,
};

export const TextWithLink: Story = {
  args: modalWindowPresets.textWithLink,
};

export const Ok: Story = {
  args: modalWindowPresets.ok,
};

export const Choose: Story = {
  args: modalWindowPresets.choose,
};

export const ThreeText: Story = {
  args: modalWindowPresets.threeText,
};

export const Imperative: Story = {
  args: modalWindowPresets.imperative,
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 32,
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 24,
        background: '#f5f5f5',
      }}
    >
      {(Object.keys(modalWindowPresets) as Array<keyof typeof modalWindowPresets>).map((key) => (
        <div key={key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, color: '#888' }}>{key}</span>
          <ModalWindow {...modalWindowPresets[key]} />
        </div>
      ))}
    </div>
  ),
};
