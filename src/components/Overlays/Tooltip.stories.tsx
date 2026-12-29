import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';

import { Tooltip, type TooltipPlacement } from '@peresoberem-platform/ui-kit';

const placements: TooltipPlacement[] = [
  'bottom',
  'bottom-start',
  'bottom-end',
  'top',
  'top-start',
  'top-end',
];

const anchor = <button type="button">Якорь</button>;

const docs = [
  'title — текст подсказки. children — один элемент-якорь.',
  'placement: bottom (по умолчанию), bottom-start, bottom-end, top, top-start, top-end.',
  'bottom ставит пузырь под якорь по центру, top — над якорем по центру.',
  'start совмещает левые края, end — правые. Стрелка смотрит в якорь.',
  'arrow по умолчанию включён. open держит подсказку открытой или закрытой.',
  'Без open подсказка появляется от наведения, фокуса и касания и прячется по Escape.',
  'disableHoverListener, disableFocusListener и disableTouchListener выключают свой слушатель.',
  'disableClickListener по умолчанию включён. Если его снять, щелчок открывает подсказку, а щелчок снаружи закрывает.',
].join(' ');

async function bubbleOf(button: HTMLElement) {
  return waitFor(() => {
    const id = button.getAttribute('aria-describedby');
    expect(id).toBeTruthy();
    const node = document.getElementById(id ?? '');
    expect(node).toBeVisible();
    return node as HTMLElement;
  });
}

async function expectPlacement(button: HTMLElement, placement: TooltipPlacement, withArrow = true) {
  const bubble = await bubbleOf(button);
  expect(bubble).toHaveAttribute('role', 'tooltip');
  expect(getComputedStyle(bubble).pointerEvents).toBe('none');

  await waitFor(() => {
    const anchorBox = button.getBoundingClientRect();
    const bubbleBox = bubble.getBoundingClientRect();
    const above = placement.startsWith('top');
    const gap = above ? anchorBox.top - bubbleBox.bottom : bubbleBox.top - anchorBox.bottom;

    expect(gap).toBeGreaterThan(6);
    expect(gap).toBeLessThan(10);
    if (above) expect(bubbleBox.bottom).toBeLessThanOrEqual(anchorBox.top);
    else expect(bubbleBox.top).toBeGreaterThanOrEqual(anchorBox.bottom);

    if (placement === 'bottom' || placement === 'top') {
      expect(Math.abs(bubbleBox.left + bubbleBox.width / 2 - (anchorBox.left + anchorBox.width / 2))).toBeLessThan(2);
    }
    if (placement.endsWith('start')) expect(Math.abs(bubbleBox.left - anchorBox.left)).toBeLessThan(2);
    if (placement.endsWith('end')) expect(Math.abs(bubbleBox.right - anchorBox.right)).toBeLessThan(2);

    const arrow = bubble.querySelector('span');
    if (!withArrow) {
      expect(arrow).toBeNull();
      return;
    }

    expect(arrow).not.toBeNull();
    const arrowBox = arrow!.getBoundingClientRect();
    const textBox = bubble.querySelector('div')!.getBoundingClientRect();
    if (above) expect(arrowBox.top).toBeGreaterThanOrEqual(textBox.bottom - 1);
    else expect(arrowBox.bottom).toBeLessThanOrEqual(textBox.top + 1);
    expect(Math.abs(arrowBox.left + arrowBox.width / 2 - (anchorBox.left + anchorBox.width / 2))).toBeLessThan(2);
  });
}

const meta = {
  component: Tooltip,
  tags: ['autodocs', 'beta'],
  decorators: [
    (Story) => (
      <div style={centered}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: { source: { type: 'dynamic' }, description: { component: docs } },
  },
  args: {
    title: 'Заголовок подсказки',
    placement: 'bottom',
    arrow: true,
    open: true,
    children: anchor,
  },
  argTypes: {
    placement: { control: 'select', options: placements },
    arrow: { control: 'boolean' },
    open: { control: 'boolean' },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvas }) => {
    await expectPlacement(canvas.getByRole('button', { name: 'Якорь' }), 'bottom');
  },
};

const centered = {
  display: 'flex',
  justifyContent: 'center',
  flexWrap: 'wrap',
  gap: 32,
  width: '100%',
  boxSizing: 'border-box',
  padding: '80px 24px',
} as const;

export const Placements: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 340px)', justifyContent: 'center', justifyItems: 'center', rowGap: 140, width: '100%', boxSizing: 'border-box', padding: '96px 24px' }}>
      {([ 'bottom', 'bottom-start', 'bottom-end', 'top', 'top-start', 'top-end'] as const).map((placement) => (
        <Tooltip key={placement} title="Заголовок подсказки" placement={placement} open>
          <button type="button">{placement}</button>
        </Tooltip>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const placement of placements) {
      await expectPlacement(canvas.getByRole('button', { name: placement }), placement);
    }
  },
};

export const Arrow: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 340px)', justifyContent: 'center', justifyItems: 'center', rowGap: 140, width: '100%', boxSizing: 'border-box', padding: '96px 24px' }}>
      <Tooltip title="Заголовок подсказки" open>
        <button type="button">Со стрелкой</button>
      </Tooltip>
      <Tooltip title="Заголовок подсказки" arrow={false} open>
        <button type="button">Без стрелки</button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvas }) => {
    await expectPlacement(canvas.getByRole('button', { name: 'Со стрелкой' }), 'bottom', true);
    await expectPlacement(canvas.getByRole('button', { name: 'Без стрелки' }), 'bottom', false);
  },
};

export const Open: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 340px)', justifyContent: 'center', justifyItems: 'center', rowGap: 140, width: '100%', boxSizing: 'border-box', padding: '96px 24px' }}>
      <Tooltip title="Заголовок подсказки" open>
        <button type="button">Открыта</button>
      </Tooltip>
      <Tooltip title="Заголовок подсказки" open={false}>
        <button type="button">Закрыта</button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const opened = canvas.getByRole('button', { name: 'Открыта' });
    const closed = canvas.getByRole('button', { name: 'Закрыта' });
    await bubbleOf(opened);
    await userEvent.click(opened);
    await userEvent.keyboard('{Escape}');
    expect(document.getElementById(opened.getAttribute('aria-describedby') ?? '')).toBeVisible();
    expect(closed).not.toHaveAttribute('aria-describedby');
    await userEvent.hover(closed);
    expect(closed).not.toHaveAttribute('aria-describedby');
  },
};

const longTitle =
  'Длинный текст подсказки, который переносится на несколько строк внутри ограничения по ширине';

function touch(button: HTMLElement, type: 'pointerdown' | 'pointerup') {
  button.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 1 }));
}

export const Triggers: Story = {
  render: () => (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 32, width: '100%', boxSizing: 'border-box', padding: '80px 24px' }}>
      <Tooltip title="Добавить" disableFocusListener>
        <button type="button">Наведение или касание</button>
      </Tooltip>
      <Tooltip title="Добавить" disableHoverListener>
        <button type="button">Фокус или касание</button>
      </Tooltip>
      <Tooltip title="Добавить" disableFocusListener disableTouchListener>
        <button type="button">Наведение</button>
      </Tooltip>
      <Tooltip
        title="Добавить"
        disableClickListener={false}
        disableHoverListener
        disableFocusListener
        disableTouchListener
      >
        <button type="button">Щелчок</button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    const hoverOrTouch = canvas.getByRole('button', { name: 'Наведение или касание' });
    const focusOrTouch = canvas.getByRole('button', { name: 'Фокус или касание' });
    const hoverOnly = canvas.getByRole('button', { name: 'Наведение' });
    const click = canvas.getByRole('button', { name: 'Щелчок' });

    await userEvent.tab();
    expect(hoverOrTouch).toHaveFocus();
    expect(hoverOrTouch).not.toHaveAttribute('aria-describedby');

    await userEvent.hover(hoverOrTouch);
    await bubbleOf(hoverOrTouch);
    await userEvent.unhover(hoverOrTouch);
    await waitFor(() => expect(hoverOrTouch).not.toHaveAttribute('aria-describedby'));

    touch(hoverOrTouch, 'pointerdown');
    await bubbleOf(hoverOrTouch);
    hoverOrTouch.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true, pointerType: 'mouse' }));
    await bubbleOf(hoverOrTouch);
    touch(hoverOrTouch, 'pointerup');
    await waitFor(() => expect(hoverOrTouch).not.toHaveAttribute('aria-describedby'));

    await userEvent.hover(focusOrTouch);
    expect(focusOrTouch).not.toHaveAttribute('aria-describedby');
    await userEvent.unhover(focusOrTouch);
    focusOrTouch.focus();
    await bubbleOf(focusOrTouch);
    focusOrTouch.blur();

    touch(hoverOnly, 'pointerdown');
    expect(hoverOnly).not.toHaveAttribute('aria-describedby');
    touch(hoverOnly, 'pointerup');
    await userEvent.hover(hoverOnly);
    await bubbleOf(hoverOnly);
    await userEvent.unhover(hoverOnly);

    expect(click).not.toHaveAttribute('aria-describedby');
    await userEvent.click(click);
    await bubbleOf(click);
    canvasElement.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await waitFor(() => expect(click).not.toHaveAttribute('aria-describedby'));
  },
};

export const LongText: Story = {
  args: { title: longTitle },
  play: async ({ canvas }) => {
    const bubble = await bubbleOf(canvas.getByRole('button', { name: 'Якорь' }));
    const text = screen.getByText(longTitle);
    expect(bubble.getBoundingClientRect().width).toBeLessThanOrEqual(340);
    expect(text.getBoundingClientRect().height).toBeGreaterThan(18);
    expect(getComputedStyle(text).color).toBe('rgb(255, 255, 255)');
    expect(getComputedStyle(text.parentElement!).backgroundColor).toBe('rgb(16, 24, 32)');
    expect(getComputedStyle(text.parentElement!).borderRadius).toBe('5px');
    expect(getComputedStyle(text).fontSize).toBe('15px');
    expect(getComputedStyle(text).lineHeight).toBe('18px');
    expect(getComputedStyle(text).fontWeight).toBe('500');
  },
};
