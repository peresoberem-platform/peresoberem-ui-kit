import type { ReactNode } from 'react';
import { Component } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

import CreateIcon from '../../icons/Create';
import NotificationIcon from '../../icons/Notification';
import { NavigationMenu, IconButton, Stack } from '../../index';

const menuItems = [
  'Проблемы',
  'Решения',
  'Сообщества',
  'Мероприятия',
  'О проекте',
  'Помощь',
];

function menu(spacing: number, trailing?: ReactNode) {
  return (
    <NavigationMenu.Menu>
      <Stack direction="row" spacing={spacing}>
        {menuItems.map((label) => (
          <NavigationMenu.MenuItem key={label} href={`#${label}`}>
            {label}
          </NavigationMenu.MenuItem>
        ))}
        {trailing}
      </Stack>
    </NavigationMenu.Menu>
  );
}

function setWidth(width: number) {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
  window.dispatchEvent(new Event('resize'));
}

const actions = (
  <NavigationMenu.Actions>
    <NavigationMenu.Button compactIcon={<CreateIcon />}>Создай проблему</NavigationMenu.Button>
    <NavigationMenu.Button tone="accent">Войти</NavigationMenu.Button>
    <IconButton color="emerald" stroke aria-label="Уведомления" icon={<NotificationIcon />} />
    <NavigationMenu.Account alt="Анна">
      <NavigationMenu.AccountItem>Профиль</NavigationMenu.AccountItem>
      <NavigationMenu.AccountItem>FAQ</NavigationMenu.AccountItem>
      <NavigationMenu.AccountItem>Выйти</NavigationMenu.AccountItem>
    </NavigationMenu.Account>
  </NavigationMenu.Actions>
);

const meta = {
  component: NavigationMenu,
  tags: ['autodocs', 'alpha'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'color: emerald или white, по умолчанию emerald. Вид выбирает ширина окна: full шире lg, short от md до lg включительно, mobile уже md. breakpoints принимает md, lg и xl; по умолчанию md 768 и lg 1080, xl вид не меняет. isAuthenticated по умолчанию false: гость видит кнопки, авторизованный — создание, колокольчик и учётку, на mobile колокольчик скрыт. hideView выключает full, short или mobile; если выключены все три, полоса бросает ошибку и не рисуется. Logo, Menu, MenuItem, MenuList, Actions, Button и Account — части NavigationMenu. Menu принимает Stack из MenuItem. Пункт с MenuList открывает панель. Button: tone contrast или accent. compactIcon на short и mobile делает круг 40px. Account рисует Avatar из src и alt. Ссылка у MenuItem, Button и Account — href или component вместе с to.',
      },
    },
  },
  args: {
    color: 'emerald',
    isAuthenticated: false,
  },
} satisfies Meta<typeof NavigationMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Full: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(4, <NavigationMenu.MenuItem>Черновик</NavigationMenu.MenuItem>)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(1081);
    await waitFor(() => expect(canvas.getByRole('img', { name: 'пересоберём' }).getBoundingClientRect().width).toBe(260));
    const link = canvas.getByRole('link', { name: 'Проблемы' });
    const draft = canvas.getByRole('button', { name: 'Черновик' });
    const linkStyle = getComputedStyle(link);
    const draftStyle = getComputedStyle(draft);
    await expect(draftStyle.backgroundColor).toBe(linkStyle.backgroundColor);
    await expect(draftStyle.fontSize).toBe(linkStyle.fontSize);
    await expect(draftStyle.minWidth).not.toBe('64px');
    const create = canvas.getByRole('button', { name: 'Создай проблему' });
    await expect(getComputedStyle(create).minWidth).not.toBe('64px');
    await expect(getComputedStyle(create).backgroundColor).toBe('rgb(255, 255, 255)');
    await expect(canvas.queryByRole('button', { name: 'Анна' })).toBeNull();
  },
};

export const Short: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(2)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    setWidth(900);
    await waitFor(() => expect(canvas.getByRole('link', { name: 'Проблемы' })).toBeVisible());
    await expect(canvas.queryByRole('link', { name: 'Решения' })).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Ещё' }));
    const row = canvas.getByRole('link', { name: 'Решения' }).closest('[data-expanded]');
    await expect(row).not.toBeNull();
    await expect(row!.getBoundingClientRect().width).toBe(600);
  },
};

export const Mobile: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(2)}
      <NavigationMenu.Actions>
        <NavigationMenu.Button compactIcon={<CreateIcon />} href="#create">
          Создай проблему
        </NavigationMenu.Button>
        <NavigationMenu.Button tone="accent">Войти</NavigationMenu.Button>
        <IconButton color="emerald" stroke aria-label="Уведомления" icon={<NotificationIcon />} />
        <NavigationMenu.Account alt="Анна">
          <NavigationMenu.AccountItem>Профиль</NavigationMenu.AccountItem>
        </NavigationMenu.Account>
      </NavigationMenu.Actions>
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(767);
    const logo = canvas.getByRole('img', { name: 'пересоберём' });
    await waitFor(() => expect(logo.getBoundingClientRect().width).toBe(40));
    await expect(logo.getBoundingClientRect().height).toBe(40);
    await expect(canvas.queryByRole('link', { name: 'Проблемы' })).toBeNull();
    await expect(canvas.queryByRole('link', { name: 'Создай проблему' })).toBeNull();
    const create = canvas.getByRole('button', { name: 'Создай проблему' });
    await expect(create).not.toHaveTextContent('Создай проблему');
    await expect(create.getBoundingClientRect().width).toBe(40);
    const collapse = canvas.getByRole('button', { name: 'Свернуть' });
    const glyph = collapse.querySelector('span');
    await expect(glyph).not.toBeNull();
    await waitFor(() =>
      expect(getComputedStyle(glyph!).transform).toBe('matrix(-1, 0, 0, -1, 0, 0)'),
    );
  },
};

export const MovedBreakpoint: Story = {
  args: { breakpoints: { lg: 1200 } },
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(2)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(1100);
    const more = await waitFor(() => canvas.getByRole('button', { name: 'Ещё' }));
    await expect(getComputedStyle(more).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(more).minWidth).not.toBe('64px');
    await expect(canvas.getByRole('img', { name: 'пересоберём' }).getBoundingClientRect().width).toBe(40);
  },
};

export const HiddenShort: Story = {
  args: { hideView: ['short'] },
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(4)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(900);
    await waitFor(() =>
      expect(canvas.getByRole('img', { name: 'пересоберём' }).getBoundingClientRect().width).toBe(260),
    );
  },
};

class ErrorProbe extends Component<{ children: ReactNode }, { message: string }> {
  state = { message: '' };

  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }

  render() {
    return this.state.message ? <p>{this.state.message}</p> : this.props.children;
  }
}

export const HiddenAll: Story = {
  args: { hideView: ['full', 'short', 'mobile'] },
  render: () => <div />,
  play: async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    flushSync(() => {
      root.render(
        <ErrorProbe>
          <NavigationMenu hideView={['full', 'short', 'mobile']} />
        </ErrorProbe>,
      );
    });
    await expect(host.textContent ?? '').toContain('blocks every view');
    root.unmount();
    host.remove();
  },
};

export const OpenMenu: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(2)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    setWidth(767);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Меню' })).toBeVisible());
    await expect(canvas.queryByRole('link', { name: 'Проблемы' })).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: 'Меню' }));
    await expect(canvas.getByRole('link', { name: 'Проблемы' })).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Закрыть' })).toBeVisible();
    await expect(canvas.queryByRole('button', { name: 'Войти' })).toBeNull();
  },
};

export const Guest: Story = {
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(4)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(1081);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Войти' })).toBeVisible());
    await expect(canvas.queryByRole('button', { name: 'Анна' })).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Уведомления' })).toBeNull();
  },
};

export const SignedIn: Story = {
  args: { isAuthenticated: true },
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(2)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(767);
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Анна' })).toBeVisible());
    await expect(canvas.queryByRole('button', { name: 'Уведомления' })).toBeNull();
    await expect(canvas.queryByRole('button', { name: 'Войти' })).toBeNull();
  },
};

export const OpenAccount: Story = {
  args: { isAuthenticated: true },
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(2)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    setWidth(767);
    const account = await waitFor(() => canvas.getByRole('button', { name: 'Анна' }));
    await expect(account.getBoundingClientRect().width).toBe(40);
    await userEvent.click(account);
    const profile = canvas.getByRole('button', { name: 'Профиль' });
    const bar = canvas.getByRole('button', { name: 'Закрыть' });
    await expect(profile).toBeVisible();
    await expect(profile.getBoundingClientRect().bottom).toBeLessThanOrEqual(bar.getBoundingClientRect().top);
  },
};

export const White: Story = {
  args: { color: 'white' },
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenu.Logo />
      {menu(4)}
      {actions}
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    setWidth(1081);
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Создай проблему' })).toHaveStyle({
        backgroundColor: 'rgb(0, 149, 122)',
        color: 'rgb(255, 255, 255)',
      }),
    );
  },
};
