import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  EventCard,
  EVENT_CARD_KINDS,
  EVENT_CARD_MODES,
  eventCardDescriptionLink,
  mapEventToCardProps,
  type EventApiList,
} from '../components';

import storyStyles from './EventCard.stories.module.scss';

const meta = {
  title: 'Cards/EventCard',
  component: EventCard,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className={storyStyles.canvas}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    kind: { control: 'radio', options: EVENT_CARD_KINDS },
    mode: { control: 'radio', options: EVENT_CARD_MODES },
    media: { control: 'radio', options: ['image', 'placeholder'] },
  },
} satisfies Meta<typeof EventCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const figmaDefaults = {
  title: 'Онлайн-встреча по проблеме буллинга в школе',
  time: '19.00',
  dateParts: ['5', 'марта', '2025'],
  mode: 'online' as const,
  sphere: 'Subjects',
  subtitle: 'Борьба с буллингом в школе: как создать безопасную среду для каждого ребенка?',
  descriptionParts: [
    {
      type: 'text' as const,
      value:
        'На встрече мы обсудим проблему школьного буллинга, её причины и последствия, а также ',
    },
    {
      type: 'link' as const,
      value: 'поделимся материалами',
      href: 'https://example.com/materials',
    },
    { type: 'text' as const, value: ' по эффективным стратегиям решения.' },
  ],
};

const illustration =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=680&q=80';

export const Playground: Story = {
  args: { ...figmaDefaults, kind: 'report' },
};

// ─── kind="report" — прошедшее событие ───────────────────────────────────────

export const Report: Story = {
  name: 'Отчёт — плитка 340px',
  args: { ...figmaDefaults, kind: 'report' },
};

export const ReportOffline: Story = {
  name: 'Отчёт — оффлайн со сферой',
  args: {
    kind: 'report',
    title: 'Оффлайн-встреча в центре',
    time: '14.30',
    dateParts: ['12', 'апреля', '2025'],
    mode: 'offline',
    sphere: 'Departments',
    subtitle: 'Встреча с экспертами и родителями',
    description: 'Описание события без ссылок.',
  },
};

export const ReportExpanded: Story = {
  name: 'Отчёт — раскрыт',
  args: { ...figmaDefaults, kind: 'report', expandable: true, defaultExpanded: true },
};

export const DescriptionWithLinks: Story = {
  name: 'Отчёт — ссылки в описании',
  args: { ...figmaDefaults, kind: 'report' },
  render: () => (
    <EventCard
      kind="report"
      title="Событие со ссылками"
      time="10.00"
      dateParts={['1', 'июня', '2025']}
      mode="online"
      sphere="Rules"
      subtitle="Подзаголовок"
      defaultExpanded
      description={
        <>
          Текст с{' '}
          <a href="https://example.com" className={eventCardDescriptionLink}>
            внешней ссылкой
          </a>{' '}
          и ещё одним{' '}
          <a href="https://example.org/page" className={eventCardDescriptionLink}>
            фрагментом
          </a>
          .
        </>
      }
    />
  ),
};

// ─── kind="announcement" — предстоящее событие ───────────────────────────────

export const Announcement: Story = {
  name: 'Анонс — с иллюстрацией',
  args: {
    ...figmaDefaults,
    kind: 'announcement',
    media: 'image',
    imageSrc: illustration,
    imageAlt: 'Онлайн-встреча',
    actionLabel: 'Регистрация',
  },
};

export const AnnouncementPlaceholder: Story = {
  name: 'Анонс — без иллюстрации',
  args: {
    ...figmaDefaults,
    kind: 'announcement',
    media: 'placeholder',
    actionLabel: 'Регистрация',
  },
};

export const AnnouncementWidths: Story = {
  name: 'Анонс — узкий и широкий контейнер',
  args: { ...figmaDefaults, kind: 'announcement' },
  render: (args) => (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={{ maxWidth: 600, width: '100%' }}>
        <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-card)' }}>
          ≤700px — без иллюстрации
        </p>
        <EventCard {...args} imageSrc={illustration} />
      </div>
      <div style={{ maxWidth: 900, width: '100%' }}>
        <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-card)' }}>
          &gt;700px — иллюстрация справа
        </p>
        <EventCard {...args} imageSrc={illustration} />
      </div>
    </div>
  ),
};

// ─── данные из API ───────────────────────────────────────────────────────────

/** Ответ бэкенда: длинный текст без пробелов + пустые поля отчёта. */
const apiResponse: EventApiList = {
  count: 2,
  totalPages: 1,
  page: 1,
  pageSize: 20,
  results: [
    {
      id: 1,
      title: 'ы'.repeat(84),
      datetime: '2026-07-30T13:55:59+03:00',
      timezone: 'UTC+3',
      format: 'online',
      sphere: { id: 1, title: 'Городская среда' },
      announcementDescription: 'ы'.repeat(560),
      reportShortDescription: '',
      reportAdditionalDescription: '',
    },
    {
      id: 2,
      title: 'Круглый стол по благоустройству дворов',
      datetime: '2026-03-05T19:00:00+03:00',
      timezone: 'UTC+3',
      format: 'offline',
      sphere: { id: 2, title: 'Городская среда' },
      announcementDescription:
        'Обсудим, как жители могут влиять на программу благоустройства и какие форматы участия работают лучше всего.',
      reportShortDescription: 'Итоги встречи: 12 предложений принято в работу.',
      reportAdditionalDescription:
        'Подробный отчёт со списком инициатив и ответственных подразделений, а также сроки реализации.',
    },
  ],
};

export const FromApiAnnouncement: Story = {
  name: 'API — анонс',
  args: { kind: 'announcement' },
  render: () => (
    <EventCard kind="announcement" event={apiResponse.results[1]} imageSrc={illustration} />
  ),
};

export const FromApiReport: Story = {
  name: 'API — отчёт',
  args: { kind: 'report' },
  render: () => <EventCard kind="report" event={apiResponse.results[1]} defaultExpanded />,
};

export const FromApiList: Story = {
  name: 'API — список results[]',
  args: { kind: 'report' },
  render: () => (
    <div className={storyStyles.grid}>
      {apiResponse.results.map((event) => (
        <EventCard key={event.id} kind="report" event={event} />
      ))}
    </div>
  ),
};

export const FromApiWithOverrides: Story = {
  name: 'API — с переопределением пропсов',
  args: { kind: 'report' },
  render: () => (
    // явные пропсы приоритетнее данных из event
    <EventCard
      kind="report"
      {...mapEventToCardProps(apiResponse.results[1], { kind: 'report' })}
      sphere="After"
      modeLabel="Гибрид"
    />
  ),
};
