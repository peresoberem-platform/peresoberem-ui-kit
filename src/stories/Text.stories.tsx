import type { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Text, TEXT_VARIANTS, type TextVariant } from '../components';

const meta = {
  title: 'Typography/Text',
  component: Text,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: TEXT_VARIANTS },
    align: { control: 'radio', options: ['start', 'center'] },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'titleBase',
    children: 'Описание',
  },
};

const serviceExamples: Record<
  Exclude<TextVariant, 'modalBody' | 'modalTitle' | 'link' | 'linksMenu'>,
  { label: string; children: ReactNode }
> = {
  titleBase: { label: 'Title / Base', children: 'Имя пользователя' },
  titleAccent: { label: 'Title / Accent', children: 'Системные Заголовки' },
  titleUp: { label: 'Title / Up', children: 'Всплывающие подсказки' },
  text: { label: 'Text', children: 'Подписи' },
  notes: {
    label: 'Notes',
    children: 'Укажите любое имя, которым вы будете представляться на платформе',
  },
  userProfile: { label: 'User profil', children: 'Алекс Угрюмый' },
  date: {
    label: 'User/date',
    children: (
      <>
        <span>11</span>
        <span>июля</span>
        <span>2024</span>
        <span>в</span>
        <span>15:45</span>
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 400 }}>
      <section>
        <h3 style={{ fontSize: 12, color: '#888', marginBottom: 16 }}>Servise</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {(Object.keys(serviceExamples) as Array<keyof typeof serviceExamples>).map((variant) => {
            const ex = serviceExamples[variant];
            return (
              <div key={variant}>
                <span style={{ fontSize: 11, color: '#888', display: 'block', marginBottom: 6 }}>
                  {ex.label}
                </span>
                {variant === 'date' ? (
                  <Text variant="date">{ex.children}</Text>
                ) : (
                  <Text variant={variant}>{ex.children}</Text>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h3 style={{ fontSize: 12, color: '#888', marginBottom: 16 }}>Links / Menu</h3>
        <div
          style={{
            display: 'inline-flex',
            padding: '12px 16px',
            background: 'var(--color-expert-element)',
          }}
        >
          <Text variant="linksMenu" as="span">
            Заголовок
          </Text>
        </div>
      </section>

      <section>
        <h3 style={{ fontSize: 12, color: '#888', marginBottom: 16 }}>Modal</h3>
        <div style={{ width: 160, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <Text variant="modalBody">Уверены ли вы в том, что хотите?</Text>
          <Text variant="modalTitle">Проблема дворов</Text>
          <Text variant="link" href="https://example.com">
            https://example.com
          </Text>
        </div>
      </section>
    </div>
  ),
};

export const TitleBase: Story = { args: { variant: 'titleBase', children: 'Имя пользователя' } };
export const Notes: Story = { args: { variant: 'notes', children: serviceExamples.notes.children } };

export const LinksMenu: Story = {
  args: { variant: 'linksMenu', children: 'Заголовок' },
  decorators: [
    (Story) => (
      <div style={{ padding: 16, background: 'var(--color-expert-element)' }}>
        <Story />
      </div>
    ),
  ],
};

export const ModalBody: Story = {
  args: { variant: 'modalBody', children: 'У вас что-то случилось' },
  parameters: { layout: 'centered' },
};
