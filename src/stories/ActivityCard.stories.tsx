import type { Meta, StoryObj } from '@storybook/react-vite';

import { ACTIVITY_CARD_VARIANTS, ActivityCard } from '../components';

import storyStyles from './EventCard.stories.module.css';

const meta = {
  title: 'Cards/ActivityCard',
  component: ActivityCard,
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
    variant: { control: 'radio', options: ACTIVITY_CARD_VARIANTS },
  },
} satisfies Meta<typeof ActivityCard>;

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
  actionLabel: 'Регистрация',
  imageSrc: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=680&q=80',
  imageAlt: 'Онлайн-встреча',
};

export const WithImage: Story = {
  name: 'With image (1076:13697)',
  args: {
    ...figmaDefaults,
    variant: 'image',
  },
};

export const Placeholder: Story = {
  name: 'Placeholder (1074:13584)',
  args: {
    ...figmaDefaults,
    variant: 'placeholder',
    imageSrc: undefined,
  },
};

export const Medium720: Story = {
  name: 'Medium 720px',
  render: () => (
    <div style={{ width: 720, minHeight: 520 }}>
      <ActivityCard {...figmaDefaults} variant="image" />
    </div>
  ),
};

export const BothVariants: Story = {
  args: {
    ...figmaDefaults,
    variant: 'image',
  },
  render: () => (
    <div style={{ display: 'grid', gap: 32 }}>
      <div style={{ maxWidth: 600, width: '100%' }}>
        <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-card)' }}>≤700px — без изображения</p>
        <ActivityCard {...figmaDefaults} variant="image" />
      </div>
      <div style={{ maxWidth: 900, width: '100%' }}>
        <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-card)' }}>&gt;700px — с изображением справа</p>
        <ActivityCard {...figmaDefaults} variant="image" />
      </div>
    </div>
  ),
};
