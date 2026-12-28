import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Avatar, type AvatarSize } from '@peresoberem-platform/ui-kit';

const sizes: AvatarSize[] = ['lg', 'md', 'sm'];
const diameters: Record<AvatarSize, number> = { lg: 80, md: 40, sm: 30 };
const annaSrc = 'https://api.dicebear.com/10.x/rings/svg?seed=258f443d';
const explicitSrc = 'https://api.dicebear.com/10.x/rings/svg?seed=photo';
const brokenPhoto = 'data:image/png;base64,aaaa';

const meta = {
  component: Avatar,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'Один компонент Avatar. name обязателен: доступное имя, инициалы (первая буква одного слова или первые буквы первых двух) и адрес https://api.dicebear.com/10.x/rings/svg?seed=<хэш name>, если src не задан. Непустой src заменяет этот адрес. size: lg 80px, md 40px (по умолчанию), sm 30px. Если картинка не загрузилась, круг --color-subjects-base и буквы.',
      },
    },
  },
  args: {
    name: 'Анна',
    size: 'md',
  },
  argTypes: {
    name: { control: 'text' },
    src: { control: 'text' },
    size: { control: 'select', options: sizes },
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { name: 'Анна', size: 'md' },
  play: async ({ canvas }) => {
    const image = (await canvas.findByRole('img', { name: 'Анна' })) as HTMLImageElement;
    const avatar = image.parentElement as HTMLElement;
    await expect(avatar).toHaveStyle({ width: '40px', height: '40px', borderRadius: '50%' });
    expect(image).toHaveAttribute('src', annaSrc);
    await waitFor(() => {
      expect(image.complete && image.naturalWidth > 0).toBe(true);
    });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {(['lg', 'md', 'sm'] as const).map((size) => (
        <Avatar key={size} name="Анна" size={size} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const images = await canvas.findAllByRole('img', { name: 'Анна' });
    expect(images).toHaveLength(3);
    for (const [index, size] of sizes.entries()) {
      const image = images[index] as HTMLImageElement;
      const avatar = image.parentElement as HTMLElement;
      const diameter = diameters[size];
      await expect(avatar).toHaveStyle({
        width: `${diameter}px`,
        height: `${diameter}px`,
        borderRadius: '50%',
      });
      expect(image).toHaveAttribute('src', annaSrc);
      await waitFor(() => {
        expect(image.complete && image.naturalWidth > 0).toBe(true);
      });
    }
  },
};

export const Photo: Story = {
  args: { name: 'Анна', src: explicitSrc },
  render: (args) => <Avatar name={args.name} size={args.size} src={args.src} />,
  play: async ({ canvas }) => {
    const image = (await canvas.findByRole('img', { name: 'Анна' })) as HTMLImageElement;
    const avatar = image.parentElement as HTMLElement;
    expect(image).toHaveAttribute('src', explicitSrc);
    expect(getComputedStyle(image).objectFit).toBe('cover');
    await waitFor(() => {
      expect(image.complete && image.naturalWidth > 0).toBe(true);
    });
    await expect(avatar).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)' });
    expect(avatar).not.toHaveTextContent('А');
  },
};

export const Fallback: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar name="Анна" src={'data:image/png;base64,aaaa'} />
      <Avatar name="Иван Петров" size="lg" src={'data:image/png;base64,aaaa'} />
      <Avatar name="Я" size="sm" src={'data:image/png;base64,aaaa'} />
    </div>
  ),
  play: async ({ canvas }) => {
    await waitFor(() => {
      expect(canvas.getByLabelText('Анна').querySelector('img')).toBeNull();
    });
    const anna = canvas.getByLabelText('Анна');
    await expect(anna).toHaveStyle({
      backgroundColor: 'rgb(13, 223, 147)',
      color: 'rgb(16, 24, 32)',
      fontWeight: '500',
      fontSize: '16px',
    });
    await waitFor(() => {
      expect(canvas.getByLabelText('Иван Петров').textContent).toBe('ИП');
    });
    const ivan = canvas.getByLabelText('Иван Петров');
    await expect(ivan).toHaveStyle({ fontSize: '32px' });
    await waitFor(() => {
      expect(canvas.getByLabelText('Я').textContent).toBe('Я');
    });
    const ya = canvas.getByLabelText('Я');
    await expect(ya).toHaveStyle({ fontSize: '12px' });
  },
};

export const BrokenImage: Story = {
  args: { name: 'Анна', src: brokenPhoto },
  play: async ({ canvas }) => {
    const avatar = canvas.getByLabelText('Анна');
    await waitFor(() => {
      expect(avatar.textContent).toBe('А');
      expect(avatar.querySelector('img')).toBeNull();
    });
    await expect(avatar).toHaveStyle({ backgroundColor: 'rgb(13, 223, 147)' });
  },
};
