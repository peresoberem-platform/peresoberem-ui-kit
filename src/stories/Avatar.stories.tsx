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
          'Составной компонент: Avatar, Avatar.Image и Avatar.Fallback. size на корне: lg 80px, md 40px (по умолчанию), sm 30px. Адрес и подпись картинки задаёт Image. Fallback виден, пока картинки нет или она не загрузилась. Круг без картинки берёт --color-subjects-base.',
      },
    },
  },
  args: {
    size: 'md',
  },
  argTypes: {
    size: { control: 'select', options: sizes },
  },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Avatar {...args} aria-label="Анна">
      <Avatar.Image src={photoSrc('Анна')} alt="Анна" />
      <Avatar.Fallback>А</Avatar.Fallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    const image = await canvas.findByRole('img', { name: 'Анна' });
    const avatar = image.parentElement as HTMLElement;
    await expect(avatar).toHaveStyle({ width: '40px', height: '40px', borderRadius: '50%' });
    expect(image).toHaveAttribute('src', photoSrc('Анна'));
    await waitFor(() => {
      expect(image.complete && image.naturalWidth > 0).toBe(true);
    });
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      {sizes.map((size) => (
        <Avatar key={size} size={size}>
          <Avatar.Image src={photoSrc(size)} alt={size} />
          <Avatar.Fallback>{size}</Avatar.Fallback>
        </Avatar>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const size of sizes) {
      const image = await canvas.findByRole('img', { name: size });
      const avatar = image.parentElement as HTMLElement;
      const diameter = diameters[size];
      await expect(avatar).toHaveStyle({
        width: `${diameter}px`,
        height: `${diameter}px`,
        borderRadius: '50%',
      });
      expect(image).toHaveAttribute('src', photoSrc(size));
      await waitFor(() => {
        expect(image.complete && image.naturalWidth > 0).toBe(true);
      });
    }
  },
};

export const Photo: Story = {
  render: () => (
    <Avatar aria-label="Анна">
      <Avatar.Image src={photoSrc('Анна')} alt="Анна" />
      <Avatar.Fallback>А</Avatar.Fallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    const image = canvas.getByRole('img', { name: 'Анна' });
    const avatar = image.parentElement as HTMLElement;
    expect(image).toHaveAttribute('src', photoSrc('Анна'));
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
    <div style={row}>
      <Avatar aria-label="Анна">
        <Avatar.Fallback>А</Avatar.Fallback>
      </Avatar>
      <Avatar size="lg" aria-label="Крупный">
        <Avatar.Fallback>К</Avatar.Fallback>
      </Avatar>
      <Avatar size="sm" aria-label="Мелкий">
        <Avatar.Fallback>М</Avatar.Fallback>
      </Avatar>
    </div>
  ),
  play: async ({ canvas }) => {
    const anna = canvas.getByLabelText('Анна');
    await expect(anna).toHaveTextContent('А');
    await expect(anna).toHaveStyle({
      backgroundColor: 'rgb(13, 223, 147)',
      color: 'rgb(16, 24, 32)',
      fontWeight: '500',
      fontSize: '16px',
    });
    await expect(canvas.getByLabelText('Крупный')).toHaveStyle({ fontSize: '32px' });
    await expect(canvas.getByLabelText('Мелкий')).toHaveStyle({ fontSize: '12px' });
  },
};

export const BrokenImage: Story = {
  render: () => (
    <Avatar aria-label="Анна">
      <Avatar.Image src={brokenPhoto} alt="Анна" />
      <Avatar.Fallback>А</Avatar.Fallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    const avatar = canvas.getByLabelText('Анна');
    await waitFor(() => {
      expect(avatar.textContent).toBe('А');
      expect(avatar.querySelector('img')).toBeNull();
    });
    await expect(avatar).toHaveStyle({ backgroundColor: 'rgb(13, 223, 147)' });
  },
};
