import type { Meta, StoryObj } from '@storybook/react-vite';

import { Header } from '../index';

const meta = {
  title: 'Navigation/Header',
  component: Header,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    variant: { control: 'radio', options: ['full', 'short'] },
  },
  args: {
    variant: 'full',
    createProblemLabel: 'Создай проблему',
    loginLabel: 'Войти',
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  args: {
    variant: 'full',
  },
};

export const Mobile: Story = {
  name: 'Mobile (5198:89035)',
  args: {
    variant: 'short',
    menuItems: [
      {
        id: 'problems',
        label: 'Проблемы',
        showDropdown: true,
        dropdownItems: [
          { id: 'problems-all',    label: 'Все проблемы',    href: '#' },
          { id: 'problems-my',     label: 'Мои проблемы',    href: '#' },
          { id: 'problems-expert', label: 'Экспертам',       href: '#' },
        ],
      },
      { id: 'events',   label: 'Мероприятия', href: '#' },
      { id: 'experts',  label: 'Эксперты',    href: '#' },
      { id: 'about',    label: 'О проекте',   href: '#' },
    ],
  },
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
  },
};

export const LoggedIn: Story = {
  name: 'Авторизован — колокольчик и аватар',
  args: {
    variant: 'full',
    isLoggedIn: true,
    userName: 'Мария Иванова',
    avatarUrl:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
  },
};

export const LoggedInNoAvatar: Story = {
  name: 'Авторизован без аватара (дефолтный глиф)',
  args: {
    variant: 'full',
    isLoggedIn: true,
    userName: 'Мария Иванова',
  },
};

export const BothVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Header variant="full" />
      <div style={{ maxWidth: 390 }}>
        <Header variant="short" />
      </div>
    </div>
  ),
};
