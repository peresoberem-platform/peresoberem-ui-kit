import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Avatar, type AvatarSize } from '../index';

const sizes: AvatarSize[] = ['lg', 'md', 'sm'];
const diameters: Record<AvatarSize, number> = { lg: 80, md: 40, sm: 30 };

function photoSrc(seed: string) {
  return `https://api.dicebear.com/10.x/rings/svg?seed=${encodeURIComponent(seed)}`;
}

const brokenPhoto = 'data:image/png;base64,aaaa';

const row = { display: 'flex', gap: 12, alignItems: 'center' } as const;

const meta = {
  title: 'Data display/Avatar',
  component: Avatar,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component:
          'size: lg 80px, md 40px (по умолчанию), sm 30px. alt — доступное имя и источник букв. src — адрес картинки. Если src нет, он пустой или картинка не загрузилась, круг берёт --color-subjects-base. Одно слово даёт первую букву, два и больше — первые буквы первых двух слов.',
      },
    },
  },
  args: {
    alt: 'Анна',
    size: 'md',
  },
  argTypes: {
    size: { control: 'select', options: sizes },
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    alt: 'Анна',
    src: photoSrc('Анна'),
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'Анна' });
    const image = avatar.querySelector('img');
    await expect(avatar).toHaveStyle({ width: '40px', height: '40px', borderRadius: '50%' });
    expect(image).toHaveAttribute('src', photoSrc('Анна'));
    await waitFor(() => {
      expect(image!.complete && image!.naturalWidth > 0).toBe(true);
    });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size} alt={size} src={photoSrc(size)} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const avatar = canvas.getByRole('img', { name: size });
      const diameter = diameters[size];
      await expect(avatar).toHaveStyle({
        width: `${diameter}px`,
        height: `${diameter}px`,
        borderRadius: '50%',
      });
      const image = avatar.querySelector('img');
      expect(image).toHaveAttribute('src', photoSrc(size));
      await waitFor(() => {
        expect(image!.complete && image!.naturalWidth > 0).toBe(true);
      });
    }
  },
};

export const Photo: Story = {
  args: {
    src: photoSrc('Анна'),
    alt: 'Анна',
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'Анна' });
    const image = avatar.querySelector('img');
    expect(image).not.toBeNull();
    expect(image).toHaveAttribute('alt', '');
    expect(image).toHaveAttribute('aria-hidden', 'true');
    expect(image).toHaveAttribute('src', photoSrc('Анна'));
    expect(getComputedStyle(image!).objectFit).toBe('cover');
    await waitFor(() => {
      expect(image!.complete && image!.naturalWidth > 0).toBe(true);
    });
    await expect(avatar).toHaveStyle({ backgroundColor: 'rgb(255, 255, 255)' });
    expect(avatar).not.toHaveTextContent('А');
  },
};

export const Letters: Story = {
  render: () => (
    <div style={row}>
      <Avatar alt="Анна" />
      <Avatar alt="Иван Петров" />
      <Avatar alt="Иван Петр Сидоров" />
      <Avatar alt="Я" />
      <Avatar alt="123" />
      <Avatar alt="Анна" src="" />
      <Avatar size="lg" alt="Крупный" />
      <Avatar size="sm" alt="Мелкий" />
    </div>
  ),
  play: async ({ canvas }) => {
    const [anna, emptySrc] = canvas.getAllByRole('img', { name: 'Анна' });
    await expect(anna).toHaveTextContent('А');
    await expect(canvas.getByRole('img', { name: 'Иван Петров' })).toHaveTextContent('ИП');
    await expect(canvas.getByRole('img', { name: 'Иван Петр Сидоров' })).toHaveTextContent('ИП');
    await expect(canvas.getByRole('img', { name: 'Я' })).toHaveTextContent('Я');
    const blank = canvas.getByRole('img', { name: '123' });
    expect(blank.textContent).toBe('');
    await expect(emptySrc).toHaveTextContent('А');

    for (const avatar of [anna, emptySrc, blank]) {
      await expect(avatar).toHaveStyle({ backgroundColor: 'rgb(13, 223, 147)' });
    }

    await expect(anna).toHaveStyle({
      color: 'rgb(16, 24, 32)',
      fontWeight: '500',
      fontSize: '16px',
    });
    await expect(canvas.getByRole('img', { name: 'Крупный' })).toHaveStyle({ fontSize: '32px' });
    await expect(canvas.getByRole('img', { name: 'Мелкий' })).toHaveStyle({ fontSize: '12px' });
  },
};

export const BrokenImage: Story = {
  args: {
    src: brokenPhoto,
    alt: 'Анна',
  },
  play: async ({ canvas }) => {
    const avatar = canvas.getByRole('img', { name: 'Анна' });
    await waitFor(() => {
      expect(avatar.textContent).toBe('А');
      expect(avatar.querySelector('img')).toBeNull();
    });
    await expect(avatar).toHaveStyle({ backgroundColor: 'rgb(13, 223, 147)' });
  },
};
