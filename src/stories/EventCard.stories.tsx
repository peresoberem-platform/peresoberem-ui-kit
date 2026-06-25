import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  EventCard,
  EVENT_CARD_MODES,
  eventCardDescriptionLink,
} from '../components';

import storyStyles from './EventCard.stories.module.css';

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
    mode: { control: 'radio', options: EVENT_CARD_MODES },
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

export const Playground: Story = {
  args: figmaDefaults,
};

export const Default: Story = {
  args: figmaDefaults,
};

export const OfflineWithSphere: Story = {
  args: {
    title: 'Оффлайн-встреча в центре',
    time: '14.30',
    dateParts: ['12', 'апреля', '2025'],
    mode: 'offline',
    sphere: 'Departments',
    subtitle: 'Встреча с экспертами и родителями',
    description: 'Описание события без ссылок.',
  },
};

export const DescriptionWithLinks: Story = {
  render: () => (
    <EventCard
      title="Событие со ссылками"
      time="10.00"
      dateParts={['1', 'июня', '2025']}
      mode="online"
      sphere="Rules"
      subtitle="Подзаголовок"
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

export const DescriptionParts: Story = {
  args: {
    ...figmaDefaults,
    description: undefined,
    descriptionParts: figmaDefaults.descriptionParts,
  },
};

export const Collapsed: Story = {
  name: 'Expandable — collapsed (default)',
  args: {
    ...figmaDefaults,
    expandable: true,
  },
};

export const ExpandedByDefault: Story = {
  name: 'Expandable — expanded',
  args: {
    ...figmaDefaults,
    expandable: true,
    defaultExpanded: true,
  },
};
