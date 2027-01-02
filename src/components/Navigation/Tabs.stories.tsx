import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';
import { IconButton, Separator, Tabs } from '@peresoberem-platform/ui-kit';
import DocumentIcon from '@peresoberem-platform/ui-kit/icons/Document';
import FavoriteIcon from '@peresoberem-platform/ui-kit/icons/Favorite';

const meta = {
  component: Tabs.Root,
  tags: ['autodocs', 'beta'],
  parameters: {
    layout: 'padded',
    docs: {
      source: { type: 'code' },
      description: { component: [
        'Горизонтальные вкладки переключают панели по общему value.',
        'Root принимает defaultValue для начального выбора либо value и onValueChange для управляемого режима.',
        'В Header поместите List с доступным названием и, при необходимости, Actions с кнопками справа. Без Actions список занимает всю ширину.',
        'Для жёлтой линии добавьте Separator с классами my-4 bg-general-yellow между Header и первой Panel.',
        'Tab принимает value, disabled и children для подписи. Panel с тем же value принимает произвольное содержимое. Стрелки переводят фокус, Enter выбирает вкладку. List поддерживает activateOnFocus.',
      ].join('\n\n') },
    },
  },
} satisfies Meta<typeof Tabs.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Controlled: Story = {
  args: { onValueChange: fn() },
  render: function Controlled({ onValueChange }) {
    const [section, setSection] = useState('projects');
    return <Tabs.Root value={section} onValueChange={(value, details) => {
      setSection(value);
      onValueChange?.(value, details);
    }}>
      <Tabs.Header>
        <Tabs.List aria-label="Каталог">
          <Tabs.Tab value="projects">Проекты</Tabs.Tab>
          <Tabs.Tab value="saved">Избранное</Tabs.Tab>
          <Tabs.Tab value="archive" disabled>Архив</Tabs.Tab>
        </Tabs.List>
      </Tabs.Header>
      <Tabs.Panel value="projects">Открытые проекты</Tabs.Panel>
      <Tabs.Panel value="saved">Сохранённые проекты</Tabs.Panel>
      <Tabs.Panel value="archive">Архивные проекты</Tabs.Panel>
    </Tabs.Root>;
  },
  play: async ({ canvas, userEvent, args }) => {
    const list = canvas.getByRole('tablist');
    await expect(canvas.queryByRole('separator')).toBeNull();
    await expect(list.parentElement).toHaveStyle({ borderBottomWidth: '0px' });
    await expect(list.clientWidth).toBe(list.parentElement!.clientWidth);
    await expect(canvas.getByRole('tab', { name: 'Архив' })).toHaveAttribute('data-disabled');
    await userEvent.click(canvas.getByRole('tab', { name: 'Избранное' }));
    await expect(args.onValueChange).toHaveBeenCalledWith('saved', expect.anything());
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent('Избранное');
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Сохранённые проекты'));
  },
};

type CatalogArgs = { onDocuments: () => void; onFavorites: () => void };
export const WithActions: StoryObj<CatalogArgs> = {
  args: { onDocuments: fn(), onFavorites: fn() },
  render: ({ onDocuments, onFavorites }) => {
    const sections = [
      ['members', 'Участники', 'Список участников'],
      ['about', 'О голосовании', 'Описание голосования'],
      ['rules', 'Правила голосования', 'Условия участия'],
      ['other', 'Другое', 'Дополнительные материалы'],
    ];
    return <Tabs.Root defaultValue="members">
      <Tabs.Header>
        <Tabs.List aria-label="Голосование">
          {sections.map(([value, label]) => <Tabs.Tab key={value} value={value}>{label}</Tabs.Tab>)}
        </Tabs.List>
        <Tabs.Actions>
          <IconButton icon={<DocumentIcon />} iconSize={20} aria-label="Документы" onClick={onDocuments} />
          <IconButton icon={<FavoriteIcon />} iconSize={20} aria-label="Избранное" onClick={onFavorites} />
        </Tabs.Actions>
      </Tabs.Header>
      <Separator className="my-4 bg-general-yellow" />
      {sections.map(([value, , content]) => <Tabs.Panel key={value} value={value}>{content}</Tabs.Panel>)}
    </Tabs.Root>;
  },
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole('tab', { name: 'Участники' });
    const documents = canvas.getByRole('button', { name: 'Документы' });
    const separator = canvas.getByRole('separator');
    const header = canvas.getByRole('tablist').parentElement!;
    await expect(separator.previousElementSibling).toBe(header);
    await expect(separator.clientWidth).toBe(header.clientWidth);
    await expect(separator).toHaveStyle({
      backgroundColor: getComputedStyle(separator).getPropertyValue('--color-general-yellow').trim(),
      marginTop: '20px',
      marginBottom: '20px',
    });
    await expect(first.getBoundingClientRect().height).toBe(30);
    await expect(documents.getBoundingClientRect().width).toBe(40);
    await userEvent.click(first);
    await userEvent.keyboard('{ArrowRight}{Enter}');
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Описание голосования'));
    await userEvent.tab();
    await expect(documents).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onDocuments).toHaveBeenCalled();
    await userEvent.click(canvas.getByRole('button', { name: 'Избранное' }));
    await expect(args.onFavorites).toHaveBeenCalled();
    await expect(canvas.getByRole('tab', { selected: true })).toHaveTextContent('О голосовании');
  },
};

export const Narrow: StoryObj<CatalogArgs> = {
  ...WithActions,
  decorators: [Story => <div style={{ width: 300, maxWidth: '100%' }}><Story /></div>],
  play: async ({ canvas, userEvent, args }) => {
    const list = canvas.getByRole('tablist');
    const header = list.parentElement!;
    await expect(list.scrollWidth).toBeGreaterThan(list.clientWidth);
    await expect(header.scrollWidth).toBe(header.clientWidth);
    await userEvent.click(canvas.getByRole('tab', { name: 'Участники' }));
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}{Enter}');
    await expect(canvas.getByRole('tab', { name: 'Другое' })).toHaveFocus();
    await expect(list.scrollLeft).toBeGreaterThan(0);
    await userEvent.tab();
    await expect(canvas.getByRole('button', { name: 'Документы' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onDocuments).toHaveBeenCalled();
    await waitFor(() => expect(canvas.getByRole('tabpanel')).toHaveTextContent('Дополнительные материалы'));
  },
};
