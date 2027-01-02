import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Component, useCallback } from 'react';
import { Controls, Description, Primary, Title } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';

import { AppBar } from '@peresoberem-platform/ui-kit';
import { LogoWordmark, LogoWordmarkWhite } from '@peresoberem-platform/ui-kit/assets';
import LogoIcon from '@peresoberem-platform/ui-kit/icons/Logo';
import LogoWhiteIcon from '@peresoberem-platform/ui-kit/icons/LogoWhite';

const guestLinks = [
  { name: 'createProblem' as const, href: '#create#' },
  { name: 'login' as const, href: '#login#' },
];

const signedInLinks = [
  { name: 'createProblem' as const, href: '#create#' },
  { name: 'notification' as const, href: '#notifications#' },
];

const account = { name: 'Анна', isAuthenticated: true };

const downCaret = 'M15 22.5L24 10.5H6L15 22.5Z';
const rightCaret = 'M22.5 15L10.5 6V24L22.5 15Z';

function frameParameters(width: number, height: number) {
  return {
    viewport: {
      options: {
        frame: {
          name: `${width}x${height}`,
          styles: { width: `${width}px`, height: `${height}px` },
          type: width < 768 ? 'mobile' : 'desktop',
        },
      },
    },
  } as const;
}

class ErrorProbe extends Component<{ children: ReactNode }, { message: string }> {
  state = { message: '' };

  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }

  render() {
    return this.state.message ? <p>{this.state.message}</p> : this.props.children;
  }
}

function visibleBanner(canvas: { getByRole: (role: string, options?: { name?: string; hidden?: boolean }) => HTMLElement }) {
  return canvas.getByRole('banner', { name: 'Полоса', hidden: false });
}

function missionTrigger(root: ParentNode) {
  return [...root.querySelectorAll('button')].find((node) => node.textContent?.includes('Миссия')) as HTMLElement;
}

function caretPath(trigger: HTMLElement) {
  return trigger.querySelector('[data-caret] path')?.getAttribute('d') ?? '';
}

function caretRotate(trigger: HTMLElement) {
  return getComputedStyle(trigger.querySelector('[data-caret]') as HTMLElement).rotate;
}

function mobileBar(root: ParentNode) {
  return [...root.querySelectorAll('div')].find((node) => getComputedStyle(node).height === '50px') as HTMLElement;
}

function casesTrigger(root: ParentNode) {
  return [...root.querySelectorAll('button')].find((node) => node.textContent?.includes('Кейсы')) as HTMLElement;
}

async function expectBarShadow(root: HTMLElement) {
  const bar = mobileBar(root);
  const sheet = (root.querySelector('[data-menu-sheet]') ?? root.querySelector('[data-account-row]')) as HTMLElement;
  await expect(getComputedStyle(root).boxShadow).toBe('none');
  await expect(getComputedStyle(root).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(getComputedStyle(bar).boxShadow).not.toBe('none');
  await expect(getComputedStyle(bar).backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
  await expect(getComputedStyle(sheet).backgroundColor).toBe(getComputedStyle(bar).backgroundColor);
  await expect(bar.getBoundingClientRect().height).toBe(50);
}

async function expectSlideSettled(node: HTMLElement) {
  await expect(getComputedStyle(node).transitionDuration).toBe('0.3s');
  await waitFor(() => expect(['none', '0px', '0px 0px']).toContain(getComputedStyle(node).translate));
}

async function expectFillSlides(node: HTMLElement, fill: string) {
  await expect(getComputedStyle(node).backgroundColor).toBe(fill);
  await expect(getComputedStyle(node).transitionDuration).toBe('0.3s');
  await expect(getComputedStyle(node).transitionProperty).toMatch(/transform|translate/);
}

async function expectStillClosed(check: () => void) {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 200);
  });
  check();
}

async function hideAndRestore(
  canvas: { getByRole: (role: string, options?: { name?: string }) => HTMLElement; queryByRole: (role: string, options?: { name?: string }) => HTMLElement | null },
  userEvent: { click: (element: HTMLElement) => Promise<void> },
  fill = 'rgb(0, 149, 122)',
) {
  const collapse = canvas.getByRole('button', { name: 'Свернуть' });
  const banner = visibleBanner(canvas);
  const openPanels = '[data-account-popup], [data-expanding-menu], [data-menu-sheet], [data-account-row]';
  await userEvent.click(collapse);
  await expect(banner.querySelector(openPanels)).toBeNull();
  const restore = await waitFor(() => {
    const button = canvas.getByRole('button', { name: 'Показать' });
    expect(getComputedStyle(button.parentElement as HTMLElement).pointerEvents).not.toBe('none');
    expect(getComputedStyle(button.parentElement as HTMLElement).opacity).toBe('1');
    return button;
  });
  await expect(canvas.queryByRole('banner', { name: 'Полоса' })).toBeNull();
  await expect(getComputedStyle(restore).backgroundColor).toBe(fill);
  await expect(Number.parseFloat(getComputedStyle(restore).borderTopWidth)).toBeGreaterThan(0);
  await expect(getComputedStyle(restore).borderTopStyle).toBe('solid');
  await expect(getComputedStyle(restore.parentElement as HTMLElement).transitionDuration).toBe('0.3s');
  await userEvent.click(restore);
  await waitFor(() => expect(visibleBanner(canvas)).toBeVisible());
  await expect(visibleBanner(canvas).querySelector(openPanels)).toBeNull();
}

async function clickOutside(userEvent: { click: (element: HTMLElement) => Promise<void> }) {
  const outside = document.createElement('button');
  outside.type = 'button';
  outside.textContent = 'Снаружи';
  document.body.append(outside);
  await userEvent.click(outside);
  outside.remove();
}

const meta = {
  component: AppBar,
  tags: ['autodocs', 'beta'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      source: { type: 'dynamic' },
      page: () => (
        <>
          <Title />
          <Description />
          <Primary />
          <Controls />
        </>
      ),
      description: {
        component:
          'color: emerald или white, по умолчанию emerald. breakpoints задаёт md, lg и xl. hideView прячет full, short или mobile. links — массив { name, href?, to?, component? }, name: createProblem, login или notification. account: name, src и isAuthenticated. setAccountMenu переписывает пункты «Профиль», «FAQ» и «Выйти». Части: Brand, Menu, Item, Link, Trigger и Content. AppBar.Item ставится прямо в AppBar.Menu. На full в Brand ставят надпись: import { LogoWordmark, LogoWordmarkWhite } from \'@peresoberem-platform/ui-kit/assets\'. На short и mobile — круглую марку: import LogoIcon from \'@peresoberem-platform/ui-kit/icons/Logo\' или import LogoWhiteIcon from \'@peresoberem-platform/ui-kit/icons/LogoWhite\'.',
      },
    },
  },
  args: {
    color: 'emerald',
    links: guestLinks,
  },
} satisfies Meta<typeof AppBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  render: (args) => (
    <AppBar {...args}>
      <AppBar.Brand full>
        <LogoWordmark />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
};

export const FullSignIn: Story = {
  name: 'Full - SignIn',
  parameters: frameParameters(1440, 900),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: {
    links: signedInLinks,
    account,
    setAccountMenu: (items) => [
      ...items.filter((item) => item.name !== 'faq'),
      { name: 'settings', label: 'Настройки', href: '#settings#' },
    ],
  },
  render: function RouteExample(args) {
    const RouteAnchor = useCallback(
      ({ to, ...rest }: { to: string } & ComponentPropsWithoutRef<'a'>) => (
        <a {...rest} href={to} data-route={to} />
      ),
      [],
    );

    return (
      <AppBar aria-label="Полоса" {...args}>
        <AppBar.Brand full>
          <LogoWordmark />
        </AppBar.Brand>
        <AppBar.Brand short mobile>
          <LogoIcon />
        </AppBar.Brand>
        <AppBar.Menu>
            <AppBar.Item>
              <AppBar.Trigger>Миссия</AppBar.Trigger>
              <AppBar.Content>
                <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
                <AppBar.Link component={RouteAnchor} to="#Маршрут#">
                  Маршрут
                </AppBar.Link>
              </AppBar.Content>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Команда#">Команда</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
            </AppBar.Item>
        </AppBar.Menu>
      </AppBar>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(1440);
    const signed = visibleBanner(canvas);
    await expect(signed.querySelector('button[aria-label="Анна"]')).not.toBeNull();
    const avatar = await waitFor(() => {
      const image = signed.querySelector('button[aria-label="Анна"] img');
      expect(image).not.toBeNull();
      return image as HTMLImageElement;
    });
    await expect(avatar.getAttribute('src') ?? '').toContain('api.dicebear.com');
    const draft = missionTrigger(signed);
    await expect(caretPath(draft)).toBe(downCaret);
    await expect(['none', '0deg']).toContain(caretRotate(draft));
    await userEvent.hover(draft);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await userEvent.unhover(draft);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).toBeNull());
    await userEvent.click(draft);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await expect(signed.querySelector('a[data-route="#Маршрут#"]')).not.toBeNull();
    await expect(caretPath(draft)).toBe(downCaret);
    await expect(['none', '0deg']).toContain(caretRotate(draft));
    await clickOutside(userEvent);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).toBeNull());
    const bell = signed.querySelector('a[aria-label="Уведомления"]') as HTMLElement;
    await expect(Number.parseFloat(getComputedStyle(bell).borderTopWidth)).toBeGreaterThan(0);
    await userEvent.click(signed.querySelector('button[aria-label="Анна"]') as HTMLElement);
    const popup = await waitFor(() => signed.querySelector('[data-account-popup]') as HTMLElement);
    await expect(popup.getBoundingClientRect().width).toBe(160);
    await expect(getComputedStyle(popup).paddingTop).toBe('10px');
    await expect(getComputedStyle(popup).borderRadius).toBe('10px');
    await expect(signed.querySelector('a[href="#profile"]')).not.toBeNull();
    await expect(signed.querySelector('a[href="#faq"]')).toBeNull();
    await expect(signed.querySelector('a[href="#settings#"]')).not.toBeNull();
    await expect(signed.querySelector('a[href="#logout"]')).not.toBeNull();
    await clickOutside(userEvent);
    await waitFor(() => expect(signed.querySelector('[data-account-popup]')).toBeNull());
    await userEvent.click(canvas.getByRole('button', { name: 'Анна' }));
    await expect(canvas.getByRole('link', { name: 'Профиль' })).toBeVisible();
    await hideAndRestore(canvas, userEvent);
  },
};

export const FullGuest: Story = {
  name: 'Full - Guest',
  parameters: frameParameters(1440, 900),
  globals: { viewport: { value: 'frame', isRotated: false } },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmark />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(1440);
    const guest = visibleBanner(canvas);
    const logo = guest.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await waitFor(() => expect(logo.getBoundingClientRect().width).toBe(260));
    await expect(logo.getBoundingClientRect().height).toBe(40);
    const word = logo.querySelector('svg') as SVGElement;
    await expect(word).not.toBeNull();
    await expect(word.getBoundingClientRect().left - logo.getBoundingClientRect().left).toBeGreaterThan(20);
    await expect(logo.getBoundingClientRect().right - word.getBoundingClientRect().right).toBeGreaterThan(20);
    const mission = missionTrigger(guest);
    const cases = guest.querySelector('a[href="#Кейсы#"]') as HTMLElement;
    await expect(cases.getBoundingClientRect().left - mission.getBoundingClientRect().right).toBe(20);
    await expect(caretPath(mission)).toBe(downCaret);
    const create = guest.querySelector('a[href="#create#"]') as HTMLElement;
    await expect(create.getBoundingClientRect().height).toBe(40);
    await expect(getComputedStyle(create).backgroundColor).toBe('rgb(255, 255, 255)');
    await expect(create).toHaveTextContent('Создай проблему');
    await expect(guest.querySelector('a[href="#login#"]')).not.toBeNull();
    await expect(guest.querySelector('button[aria-label="Анна"]')).toBeNull();
    const collapse = guest.querySelector('button[aria-label="Свернуть"]') as HTMLElement;
    await expect(getComputedStyle(collapse).borderTopColor).toBe('rgb(255, 255, 255)');
    const menuRoot = guest.querySelector('nav') as HTMLElement;
    await expect(getComputedStyle(menuRoot).marginLeft).toBe('5px');
    await expect(getComputedStyle(menuRoot).marginRight).toBe('5px');
    const contacts = guest.querySelector('a[href="#Контакты#"]') as HTMLElement;
    await expect(contacts).toBeVisible();
    await expect(contacts.getBoundingClientRect().right).toBeLessThanOrEqual(guest.getBoundingClientRect().right);
    await expect(getComputedStyle(guest).transitionDuration).toBe('0.3s');
    await hideAndRestore(canvas, userEvent);
  },
};

export const FullOverflow: Story = {
  name: 'Full - Overflow',
  parameters: frameParameters(1440, 900),
  globals: { viewport: { value: 'frame', isRotated: false } },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmark />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoIcon />
      </AppBar.Brand>
      <AppBar.Menu>
        <AppBar.Item>
          <AppBar.Trigger>Миссия</AppBar.Trigger>
          <AppBar.Content>
            <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
            <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
          </AppBar.Content>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Команда#">Команда</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Партнёры#">Партнёры</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Новости#">Новости</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Вакансии#">Вакансии</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Отчёты#">Отчёты</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Помощь#">Помощь</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Сообщество#">Сообщество</AppBar.Link>
        </AppBar.Item>
        <AppBar.Item>
          <AppBar.Link href="#Документы#">Документы</AppBar.Link>
        </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(1440);
    const guest = visibleBanner(canvas);
    const scroll = guest.querySelector('[data-menu-scroll]') as HTMLElement;
    await expect(scroll.scrollWidth).toBeGreaterThan(scroll.clientWidth);
    await expect(getComputedStyle(scroll).scrollbarWidth).toBe('none');
    const create = guest.querySelector('a[href="#create#"]') as HTMLElement;
    await expect(scroll.getBoundingClientRect().right).toBeLessThanOrEqual(create.getBoundingClientRect().left);
    await userEvent.click(missionTrigger(guest));
    await waitFor(() => expect(guest.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await expect(guest.querySelector('a[href="#Маршрут#"]')).not.toBeNull();
  },
};

export const ShortSignIn: Story = {
  name: 'Short - SignIn',
  parameters: frameParameters(1080, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: {
    links: signedInLinks,
    account,
  },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmark />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(1080);
    const signed = await waitFor(() => visibleBanner(canvas));
    const logo = signed.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await expect((logo.querySelector('span') as HTMLElement).getBoundingClientRect().width).toBe(40);
    await expect(getComputedStyle(logo).paddingRight).toBe('5px');
    const mission = missionTrigger(signed);
    await expect(caretPath(mission)).toBe(downCaret);
    await userEvent.hover(mission);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await userEvent.unhover(mission);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).toBeNull());
    await userEvent.click(mission);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await expect(signed.querySelector('a[href="#Маршрут#"]')).not.toBeNull();
    await expect(caretPath(mission)).toBe(downCaret);
    await expect(['none', '0deg']).toContain(caretRotate(mission));
    await clickOutside(userEvent);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).toBeNull());
    await userEvent.click(signed.querySelector('button[aria-label="Анна"]') as HTMLElement);
    const popup = await waitFor(() => signed.querySelector('[data-account-popup]') as HTMLElement);
    await expect(popup.getBoundingClientRect().width).toBe(160);
    await expect(signed.querySelector('a[href="#profile"]')).not.toBeNull();
    await expect(signed.querySelector('a[href="#faq"]')).not.toBeNull();
    await expect(signed.querySelector('a[href="#logout"]')).not.toBeNull();
    const bell = signed.querySelector('a[aria-label="Уведомления"]') as HTMLElement;
    await expect(Number.parseFloat(getComputedStyle(bell).borderTopWidth)).toBeGreaterThan(0);
    await hideAndRestore(canvas, userEvent);
  },
};

export const ShortGuest: Story = {
  name: 'Short - Guest',
  parameters: frameParameters(1080, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmark />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(1080);
    const guest = await waitFor(() => visibleBanner(canvas));
    const logo = guest.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await expect((logo.querySelector('span') as HTMLElement).getBoundingClientRect().width).toBe(40);
    await expect(getComputedStyle(logo).paddingRight).toBe('5px');
    const menuRoot = guest.querySelector('nav') as HTMLElement;
    await expect(getComputedStyle(menuRoot).marginLeft).toBe('5px');
    await expect(getComputedStyle(menuRoot).marginRight).toBe('5px');
    await expect(guest.querySelector('a[href="#Кейсы#"]')).toBeNull();
    const ellipsis = guest.querySelector('button[aria-label="Ещё"]') as HTMLElement;
    await expect(getComputedStyle(ellipsis).textDecorationLine).toBe('underline');
    await expect(getComputedStyle(ellipsis.parentElement as HTMLElement).listStyleType).toBe('none');
    const create = guest.querySelector('a[aria-label="Создай проблему"]') as HTMLElement;
    await expect(create.getBoundingClientRect().width).toBe(40);
    await expect(create).not.toHaveTextContent('Создай проблему');
    await userEvent.click(ellipsis);
    const row = await waitFor(() => guest.querySelector('[data-expanded]') as HTMLElement);
    await expect(row.getBoundingClientRect().width).toBe(600);
    await expect(getComputedStyle(row).scrollbarWidth).toBe('none');
    const first = missionTrigger(guest);
    const second = guest.querySelector('a[href="#Кейсы#"]') as HTMLElement;
    await expect(second.getBoundingClientRect().left - first.getBoundingClientRect().right).toBe(20);
    await userEvent.click(first);
    await waitFor(() => expect(guest.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await expect(guest.querySelector('a[href="#Маршрут#"]')).not.toBeNull();
    await expect(caretPath(first)).toBe(downCaret);
    await expect(['none', '0deg']).toContain(caretRotate(first));
    await clickOutside(userEvent);
    await waitFor(() => expect(guest.querySelector('[data-expanded]')).toBeNull());
    await userEvent.click(canvas.getByRole('button', { name: 'Ещё' }));
    await userEvent.click(missionTrigger(guest));
    await waitFor(() => expect(guest.querySelector('[data-expanding-menu]')).toBeVisible());
    await hideAndRestore(canvas, userEvent);
    await expect(canvas.getByRole('button', { name: 'Ещё' })).toBeVisible();
  },
};

export const MobileSignIn: Story = {
  name: 'Mobile - SignIn',
  parameters: frameParameters(767, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: {
    links: signedInLinks,
    account,
  },
  render: function RouteExample(args) {
    const RouteAnchor = useCallback(
      ({ to, ...rest }: { to: string } & ComponentPropsWithoutRef<'a'>) => (
        <a {...rest} href={to} data-route={to} />
      ),
      [],
    );

    return (
      <AppBar aria-label="Полоса" {...args}>
        <AppBar.Brand full>
          <LogoWordmark />
        </AppBar.Brand>
        <AppBar.Brand short mobile>
          <LogoIcon />
        </AppBar.Brand>
        <AppBar.Menu>
            <AppBar.Item>
              <AppBar.Trigger>Миссия</AppBar.Trigger>
              <AppBar.Content>
                <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
                <AppBar.Link component={RouteAnchor} to="#Маршрут#">
                  Маршрут
                </AppBar.Link>
              </AppBar.Content>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Trigger>Кейсы</AppBar.Trigger>
              <AppBar.Content>
                <AppBar.Link href="#ВсеКейсы#">Все кейсы</AppBar.Link>
                <AppBar.Link href="#АрхивКейсов#">Архив</AppBar.Link>
              </AppBar.Content>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Команда#">Команда</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
            </AppBar.Item>
        </AppBar.Menu>
      </AppBar>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(767);
    const signed = await waitFor(() => visibleBanner(canvas));
    await expect(signed.getBoundingClientRect().bottom).toBe(window.innerHeight);
    await expect(getComputedStyle(signed).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(mobileBar(signed)).backgroundColor).toBe('rgb(0, 149, 122)');
    await expect(signed.querySelector('button[aria-label="Анна"]')).not.toBeNull();
    await expect(signed.querySelector('a[aria-label="Уведомления"]')).toBeNull();
    const menuButton = signed.querySelector('button[aria-label="Меню"]') as HTMLElement;
    await expect(Number.parseFloat(getComputedStyle(menuButton).borderTopWidth)).toBeGreaterThan(0);
    await userEvent.hover(menuButton);
    await expectStillClosed(() => expect(signed.querySelector('[data-menu-sheet]')).toBeNull());
    await userEvent.unhover(menuButton);
    const accountButton = signed.querySelector('button[aria-label="Анна"]') as HTMLElement;
    await userEvent.hover(accountButton);
    await expectStillClosed(() => expect(signed.querySelector('[data-account-row]')).toBeNull());
    await userEvent.unhover(accountButton);
    await userEvent.click(menuButton);
    const trigger = await waitFor(() => {
      const node = missionTrigger(signed);
      expect(node).toBeTruthy();
      return node;
    });
    const sheet = signed.querySelector('[data-menu-sheet]') as HTMLElement;
    await expect(sheet.getBoundingClientRect().height).toBeLessThanOrEqual(380);
    await expect(getComputedStyle(sheet).paddingBottom).toBe('30px');
    await expectFillSlides(sheet, 'rgb(0, 149, 122)');
    await expectSlideSettled(sheet);
    await expect(sheet.getBoundingClientRect().bottom).toBe(mobileBar(signed).getBoundingClientRect().top);
    await expectBarShadow(signed);
    const close = signed.querySelector('button[aria-label="Закрыть"]') as HTMLElement;
    await expect(Number.parseFloat(getComputedStyle(close).borderTopWidth)).toBeGreaterThan(0);
    await expect(signed.querySelector('a[href="#login#"]')).toBeNull();
    await expect(signed.querySelector('button[aria-label="Свернуть"]')).toBeNull();
    await expect(caretPath(trigger)).toBe(rightCaret);
    await expect(['none', '0deg']).toContain(caretRotate(trigger));
    await userEvent.hover(trigger);
    await expectStillClosed(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect((signed.querySelector('[data-nested-panel]') as HTMLElement).getBoundingClientRect().height).toBe(0);
    });
    await userEvent.unhover(trigger);
    await userEvent.click(trigger);
    const nested = await waitFor(() => {
      const node = signed.querySelector('a[href="#Открытые#"]') as HTMLElement;
      expect(node).toBeVisible();
      return node;
    });
    await expect(signed.querySelector('a[data-route="#Маршрут#"]')).not.toBeNull();
    await expect(getComputedStyle(nested).backgroundColor).toBe('rgb(255, 255, 255)');
    await expect(getComputedStyle(nested.parentElement!).backgroundColor).toBe('rgb(230, 230, 230)');
    await expect(getComputedStyle(nested.closest('[data-nested-panel]') as HTMLElement).transitionDuration).toBe('0.3s');
    await expect(nested.getBoundingClientRect().right).toBeLessThanOrEqual(signed.getBoundingClientRect().right);
    await waitFor(() => expect(caretRotate(trigger)).toBe('90deg'), { timeout: 2000 });
    await expect(getComputedStyle(trigger.querySelector('[data-caret]') as HTMLElement).transitionDuration).toBe('0.3s');
    await userEvent.hover(casesTrigger(signed));
    await expectStillClosed(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      expect(casesTrigger(signed).getAttribute('aria-expanded')).toBe('false');
      expect((signed.querySelector('a[href="#Открытые#"]') as HTMLElement).closest('[data-nested-panel]')!.getBoundingClientRect().height).toBeGreaterThan(0);
    });
    await userEvent.unhover(casesTrigger(signed));
    await userEvent.click(trigger);
    await waitFor(() => {
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect((signed.querySelector('a[href="#Открытые#"]') as HTMLElement).closest('[data-nested-panel]')!.getBoundingClientRect().height).toBe(0);
    }, { timeout: 2000 });
    await userEvent.click(trigger);
    await waitFor(() => expect(signed.querySelector('a[href="#Открытые#"]')).toBeVisible());
    await userEvent.click(casesTrigger(signed));
    await waitFor(() => expect(signed.querySelector('a[href="#ВсеКейсы#"]')).toBeVisible());
    await waitFor(() => {
      const closed = signed.querySelector('a[href="#Открытые#"]') as HTMLElement | null;
      expect(closed).not.toBeNull();
      expect((closed!.closest('[data-nested-panel]') as HTMLElement).getBoundingClientRect().height).toBe(0);
    }, { timeout: 2000 });
    await userEvent.click(casesTrigger(signed));
    await waitFor(() => {
      const closed = signed.querySelector('a[href="#ВсеКейсы#"]') as HTMLElement | null;
      expect(closed).not.toBeNull();
      expect((closed!.closest('[data-nested-panel]') as HTMLElement).getBoundingClientRect().height).toBe(0);
    }, { timeout: 2000 });
    await userEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'));
    await userEvent.click(close);
    await waitFor(() => expect(signed.querySelector('[data-menu-sheet]')).toBeNull());
    await hideAndRestore(canvas, userEvent);
    await userEvent.click(signed.querySelector('button[aria-label="Меню"]') as HTMLElement);
    await expect(missionTrigger(signed)).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => signed.querySelector('[data-menu-sheet]'));
    await clickOutside(userEvent);
    await waitFor(() => expect(signed.querySelector('[data-menu-sheet]')).toBeNull());
    await userEvent.click(signed.querySelector('button[aria-label="Анна"]') as HTMLElement);
    const profile = await waitFor(() => signed.querySelector('a[href="#profile"]') as HTMLElement);
    await expect(profile).toHaveStyle({ height: '30px' });
    const accountRow = signed.querySelector('[data-account-row]') as HTMLElement;
    await expectFillSlides(accountRow, 'rgb(0, 149, 122)');
    await expectSlideSettled(accountRow);
    await expect(accountRow.getBoundingClientRect().bottom).toBe(mobileBar(signed).getBoundingClientRect().top);
    await expectBarShadow(signed);
    const accountClose = signed.querySelector('button[aria-label="Закрыть"]') as HTMLElement;
    await expect(profile.getBoundingClientRect().bottom).toBeLessThanOrEqual(accountClose.getBoundingClientRect().top);
    await expect(signed.querySelector('button[aria-label="Свернуть"]')).toBeNull();
    await userEvent.click(accountClose);
    await waitFor(() => expect(signed.querySelector('[data-account-row]')).toBeNull());
    await hideAndRestore(canvas, userEvent);
  },
};

export const MobileGuest: Story = {
  name: 'Mobile - Guest',
  parameters: frameParameters(767, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  render: (args) => (
    <>
      <AppBar aria-label="Полоса" {...args}>
        <AppBar.Brand full>
          <LogoWordmark />
        </AppBar.Brand>
        <AppBar.Brand short mobile>
          <LogoIcon />
        </AppBar.Brand>
        <AppBar.Menu>
            <AppBar.Item>
              <AppBar.Trigger>Миссия</AppBar.Trigger>
              <AppBar.Content>
                <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
                <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
              </AppBar.Content>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Команда#">Команда</AppBar.Link>
            </AppBar.Item>
            <AppBar.Item>
              <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
            </AppBar.Item>
        </AppBar.Menu>
      </AppBar>
      <button type="button">Страница</button>
    </>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(767);
    const guest = await waitFor(() => visibleBanner(canvas));
    const barHost = guest.parentElement as HTMLElement;
    await expect(barHost.getBoundingClientRect().height).toBeLessThan(window.innerHeight);
    await expect(guest.getBoundingClientRect().bottom).toBe(window.innerHeight);
    const page = canvas.getByRole('button', { name: 'Страница' });
    await expect(page).toBeVisible();
    await expect(page.getBoundingClientRect().bottom).toBeLessThanOrEqual(guest.getBoundingClientRect().top);
    const pageBox = page.getBoundingClientRect();
    await expect(document.elementFromPoint(pageBox.left + 4, pageBox.top + 4)).toBe(page);
    let pagePressed = false;
    page.addEventListener('click', () => {
      pagePressed = true;
    });
    await userEvent.click(page);
    await expect(pagePressed).toBe(true);
    await expect(guest.contains(page)).toBe(false);
    await expect(getComputedStyle(guest).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(mobileBar(guest)).backgroundColor).toBe('rgb(0, 149, 122)');
    const logo = guest.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await expect(logo.getBoundingClientRect().width).toBe(40);
    await expect(logo.getBoundingClientRect().height).toBe(40);
    await expect(guest.querySelector('a[href="#Миссия#"]')).toBeNull();
    await expect(guest.querySelector('button[aria-label="Меню"]')).not.toBeNull();
    const create = guest.querySelector('a[aria-label="Создай проблему"]') as HTMLElement;
    await expect(create.getBoundingClientRect().width).toBe(40);
    await expect(guest.querySelector('a[href="#login#"]')).not.toBeNull();
    const hamburger = guest.querySelector('button[aria-label="Меню"]') as HTMLElement;
    await expect(hamburger).not.toBeNull();
    await expect(Number.parseFloat(getComputedStyle(hamburger).borderTopWidth)).toBeGreaterThan(0);
    const collapse = guest.querySelector('button[aria-label="Свернуть"]') as HTMLElement;
    const glyph = collapse.querySelector('span');
    await expect(glyph).not.toBeNull();
    await waitFor(() =>
      expect(getComputedStyle(glyph!).transform).toBe('matrix(-1, 0, 0, -1, 0, 0)'),
    );
    await expect(getComputedStyle(guest.querySelector('div') as HTMLElement).paddingLeft).toBe('20px');
    await userEvent.click(hamburger);
    const trigger = await waitFor(() => missionTrigger(guest));
    const sheet = guest.querySelector('[data-menu-sheet]') as HTMLElement;
    await waitFor(() => expect(sheet.getBoundingClientRect().bottom).toBe(mobileBar(guest).getBoundingClientRect().top));
    const sheetBox = sheet.getBoundingClientRect();
    const sheetHit = document.elementFromPoint(sheetBox.left + 8, sheetBox.top + 8);
    await expect(sheetHit).not.toBeNull();
    await expect(sheet.contains(sheetHit) || sheetHit === sheet).toBe(true);
    await expect(caretPath(trigger)).toBe(rightCaret);
    await userEvent.click(trigger);
    await waitFor(() => expect(guest.querySelector('a[href="#Открытые#"]')).toBeVisible());
    await expect(guest.querySelector('a[href="#Маршрут#"]')).not.toBeNull();
    await expect(getComputedStyle(guest.querySelector('a[href="#Открытые#"]')!.closest('[data-nested-panel]') as HTMLElement).transitionDuration).toBe('0.3s');
    await waitFor(() => expect(caretRotate(trigger)).toBe('90deg'), { timeout: 2000 });
    await userEvent.click(trigger);
    await waitFor(() => {
      const closed = guest.querySelector('a[href="#Открытые#"]') as HTMLElement | null;
      expect(closed).not.toBeNull();
      expect((closed!.closest('[data-nested-panel]') as HTMLElement).getBoundingClientRect().height).toBe(0);
    });
    await userEvent.click(guest.querySelector('button[aria-label="Закрыть"]') as HTMLElement);
    await waitFor(() => expect(guest.querySelector('[data-menu-sheet]')).toBeNull());
    await userEvent.click(canvas.getByRole('button', { name: 'Свернуть' }));
    const restore = await waitFor(() => {
      const button = canvas.getByRole('button', { name: 'Показать' });
      expect(getComputedStyle(button.parentElement as HTMLElement).pointerEvents).not.toBe('none');
      expect(getComputedStyle(button.parentElement as HTMLElement).opacity).toBe('1');
      return button;
    });
    await expect(canvas.queryByRole('banner', { name: 'Полоса' })).toBeNull();
    const collapsedPageBox = page.getBoundingClientRect();
    await expect(document.elementFromPoint(collapsedPageBox.left + 4, collapsedPageBox.top + 4)).toBe(page);
    pagePressed = false;
    await userEvent.click(page);
    await expect(pagePressed).toBe(true);
    await userEvent.click(restore);
    await waitFor(() => expect(visibleBanner(canvas)).toBeVisible());
    await hideAndRestore(canvas, userEvent);
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    flushSync(() => {
      root.render(
        <ErrorProbe>
          <AppBar hideView={['full', 'short', 'mobile']} />
        </ErrorProbe>,
      );
    });
    await expect(host.textContent ?? '').toContain('blocks every view');
    flushSync(() => {
      root.render(
        <AppBar links={signedInLinks} account={{ isAuthenticated: true }}>
          <AppBar.Brand full>
            <LogoWordmark />
          </AppBar.Brand>
          <AppBar.Brand short mobile>
            <LogoIcon />
          </AppBar.Brand>
        </AppBar>,
      );
    });
    await expect(host.querySelector('button[aria-label="test"]')).not.toBeNull();
    root.unmount();
    host.remove();
  },
};

export const WhiteFull: Story = {
  name: 'White - full',
  parameters: frameParameters(1440, 900),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: {
    color: 'white',
    links: guestLinks,
  },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmarkWhite />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoWhiteIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(1440);
    const white = visibleBanner(canvas);
    await expect(getComputedStyle(white).backgroundColor).toBe('rgb(255, 255, 255)');
    const logo = white.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await expect(logo.getBoundingClientRect().width).toBe(260);
    const word = logo.querySelector('svg') as SVGElement;
    await expect(word.querySelector('[fill="#00957A"], [fill="#00957a"]')).not.toBeNull();
    const create = white.querySelector('a[href="#create#"]') as HTMLElement;
    await expect(getComputedStyle(create).backgroundColor).toBe('rgb(0, 149, 122)');
    const collapse = white.querySelector('button[aria-label="Свернуть"]') as HTMLElement;
    await expect(getComputedStyle(collapse).borderTopColor).toBe('rgb(0, 149, 122)');
    const draft = missionTrigger(white);
    await userEvent.click(draft);
    await waitFor(() => expect(white.querySelector('a[href="#Открытые#"]')).not.toBeNull());
    await expect(white.querySelector('a[href="#Маршрут#"]')).not.toBeNull();
    await expect(caretPath(draft)).toBe(downCaret);
    await expect(['none', '0deg']).toContain(caretRotate(draft));
    const popup = white.querySelector('[data-expanding-menu]') as HTMLElement;
    await expect(getComputedStyle(popup).borderRadius).toBe('0px');
    await hideAndRestore(canvas, userEvent, 'rgb(255, 255, 255)');
  },
};

export const WhiteShort: Story = {
  name: 'White - short',
  parameters: frameParameters(1080, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: {
    color: 'white',
    links: guestLinks,
  },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmarkWhite />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoWhiteIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas }) => {
    await expect(window.innerWidth).toBe(1080);
    const white = await waitFor(() => visibleBanner(canvas));
    await expect(getComputedStyle(white).backgroundColor).toBe('rgb(255, 255, 255)');
    const logo = white.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await expect((logo.querySelector('span') as HTMLElement).getBoundingClientRect().width).toBe(40);
    await expect(logo.querySelector('svg')).not.toBeNull();
    const mark = logo.querySelector('rect') as SVGRectElement;
    await expect(mark.getAttribute('fill')).toBe('#00957A');
    const ellipsis = white.querySelector('button[aria-label="Ещё"]') as HTMLElement;
    await expect(getComputedStyle(ellipsis).textDecorationLine).toBe('underline');
    await expect(getComputedStyle(ellipsis.parentElement as HTMLElement).listStyleType).toBe('none');
    await expect(caretPath(missionTrigger(white))).toBe(downCaret);
  },
};

export const WhiteMobile: Story = {
  name: 'White - mobile',
  parameters: frameParameters(767, 800),
  globals: { viewport: { value: 'frame', isRotated: false } },
  args: {
    color: 'white',
    links: guestLinks,
  },
  render: (args) => (
    <AppBar aria-label="Полоса" {...args}>
      <AppBar.Brand full>
        <LogoWordmarkWhite />
      </AppBar.Brand>
      <AppBar.Brand short mobile>
        <LogoWhiteIcon />
      </AppBar.Brand>
      <AppBar.Menu>
          <AppBar.Item>
            <AppBar.Trigger>Миссия</AppBar.Trigger>
            <AppBar.Content>
              <AppBar.Link href="#Открытые#">Открытые</AppBar.Link>
              <AppBar.Link href="#Маршрут#">Маршрут</AppBar.Link>
            </AppBar.Content>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Кейсы#">Кейсы</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Мероприятия#">Мероприятия</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Команда#">Команда</AppBar.Link>
          </AppBar.Item>
          <AppBar.Item>
            <AppBar.Link href="#Контакты#">Контакты</AppBar.Link>
          </AppBar.Item>
      </AppBar.Menu>
    </AppBar>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(window.innerWidth).toBe(767);
    const white = await waitFor(() => visibleBanner(canvas));
    await expect(getComputedStyle(white).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(getComputedStyle(mobileBar(white)).backgroundColor).toBe('rgb(255, 255, 255)');
    const logo = white.querySelector('[aria-label="пересоберём"]') as HTMLElement;
    await expect(logo.getBoundingClientRect().width).toBe(40);
    const mark = logo.querySelector('rect') as SVGRectElement;
    await expect(mark.getAttribute('fill')).toBe('#00957A');
    await userEvent.click(white.querySelector('button[aria-label="Меню"]') as HTMLElement);
    const sheet = await waitFor(() => white.querySelector('[data-menu-sheet]') as HTMLElement);
    await expect(sheet.getBoundingClientRect().height).toBeLessThanOrEqual(380);
    await expectSlideSettled(sheet);
    await expectBarShadow(white);
    const trigger = missionTrigger(white);
    await expect(caretPath(trigger)).toBe(rightCaret);
    await userEvent.click(trigger);
    await waitFor(() => expect(white.querySelector('a[href="#Открытые#"]')).toBeVisible());
    await expect(white.querySelector('a[href="#Маршрут#"]')).not.toBeNull();
    await waitFor(() => expect(caretRotate(trigger)).toBe('90deg'), { timeout: 2000 });
    const nestedList = white.querySelector('a[href="#Открытые#"]')?.parentElement as HTMLElement;
    await expect(getComputedStyle(nestedList).borderRadius).toBe('0px');
    await expect(getComputedStyle(nestedList.closest('[data-nested-panel]') as HTMLElement).transitionDuration).toBe('0.3s');
    await userEvent.click(trigger);
    await waitFor(() => {
      const closed = white.querySelector('a[href="#Открытые#"]') as HTMLElement | null;
      expect(closed).not.toBeNull();
      expect((closed!.closest('[data-nested-panel]') as HTMLElement).getBoundingClientRect().height).toBe(0);
    });
  },
};
