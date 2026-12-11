import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { ACHIEVEMENT_CARD_VARIANTS, AchievementCard } from '../index';

const image =
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=340&h=340&q=80';

const meta = {
  title: 'Cards/AchievementCard',
  component: AchievementCard,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
} satisfies Meta<typeof AchievementCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    title: 'название Ачивки две строчки',
    imageSrc: image,
    imageAlt: 'Ачивка',
    description: 'Какой-то текст про ачивку, например как её получить',
  },
  play: async ({ canvas }) => {
    const media = canvas.getByAltText('Ачивка').parentElement as HTMLElement;
    const card = media.parentElement as HTMLElement;

    await expect(card.getBoundingClientRect().width).toBe(160);
    await expect(media.getBoundingClientRect().width).toBe(160);
    await expect(media.getBoundingClientRect().height).toBe(160);
  },
};

export const Variants: Story = {
  args: Playground.args,
  render: (args) => (
    <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
      {ACHIEVEMENT_CARD_VARIANTS.map((variant) => (
        <AchievementCard key={variant} {...args} variant={variant} />
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  args: { ...Playground.args, variant: 'disabled' },
};

export const New: Story = {
  args: { ...Playground.args, variant: 'new' },
};

export const Opened: Story = {
  args: { ...Playground.args, isOpen: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Закрыть' })).toBeVisible();
    await expect(canvas.getByText(/Какой-то текст/)).toBeVisible();

    const media = canvas.getByAltText('Ачивка').parentElement as HTMLElement;
    const card = media.parentElement as HTMLElement;

    await expect(card.getBoundingClientRect().width).toBe(420);
    await expect(media.getBoundingClientRect().width).toBe(340);
    await expect(media.getBoundingClientRect().height).toBe(340);
  },
};

export const WithoutText: Story = {
  args: { ...Playground.args, description: undefined },
};

export const WithoutImage: Story = {
  args: { ...Playground.args, imageSrc: undefined },
};
