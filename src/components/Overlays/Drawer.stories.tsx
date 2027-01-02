import { useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, waitFor } from 'storybook/test';
import { Button, Drawer, IconButton } from '@peresoberem-platform/ui-kit';
import CloseIcon from '@peresoberem-platform/ui-kit/icons/Close';

const meta = {
  component: Drawer.Root,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: { description: { component: 'Root принимает open и onOpenChange для управляемого состояния или defaultOpen для начального. swipeDirection задаёт направление закрытия, snapPoints — положения остановки. Portal и Viewport размещают Popup. Title и Description связывают панель с заголовком и описанием. Trigger и Close поддерживают render для своей кнопки.' } },
  },
} satisfies Meta<typeof Drawer.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: function SidePanel() {
    const popupRef = useRef<HTMLDivElement>(null);
    return (
      <Drawer.Root swipeDirection="right">
        <Drawer.Trigger render={<Button>Открыть панель</Button>} />
        <Drawer.Portal>
          <Drawer.Viewport className="fixed inset-0 flex justify-end">
            <Drawer.Popup ref={popupRef} initialFocus={popupRef} className={({ open }) => open ? 'w-[260px] p-4 translate-x-(--drawer-swipe-movement-x)' : ''}>
              <Drawer.Title>Настройки</Drawer.Title>
              <Drawer.Description>Параметры отображения</Drawer.Description>
              <Drawer.Close render={<Button>Закрыть</Button>} />
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Открыть панель' });
    await userEvent.click(trigger);
    const popup = await screen.findByRole('dialog', { name: 'Настройки' });
    await waitFor(() => expect(popup).toHaveFocus());
    expect(popup).toHaveAccessibleDescription('Параметры отображения');
    expect(popup.offsetWidth).toBe(260);
    expect(getComputedStyle(popup).backgroundColor).toBe('rgb(255, 255, 255)');
    expect(getComputedStyle(popup).boxShadow).toContain('0px 0px 12px');
    expect(getComputedStyle(screen.getByRole('heading', { name: 'Настройки' })).fontSize).toBe('24px');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const MobileFilters: Story = {
  globals: { viewport: { value: 'mobileFilters' } },
  parameters: { viewport: { options: { mobileFilters: { name: '392 px', styles: { width: '392px', height: '780px' }, type: 'mobile' } } } },
  render: function FiltersExample() {
    const categories = ['Экология', 'Городская среда', 'Медицина', 'Образование'];
    const sortOrders = ['Бюджет, сначала меньший', 'Бюджет, сначала больший'];
    const empty = { categories: [] as string[], sort: '' };
    const circle = 'box-border m-0 size-[20px] shrink-0 appearance-none rounded-full border-rule border-solid border-general-black bg-general-grey-light checked:bg-general-yellow';
    const groupLabel = 'm-0 flex h-[40px] items-center text-18 font-medium italic';
    const row = 'ml-[32px] flex h-[40px] box-border items-center justify-between gap-1 border-0 border-b-rule border-solid border-general-grey-light pr-2 text-18 font-light italic';
    const [saved, setSaved] = useState({ categories: ['Экология'], sort: '' });
    const [draft, setDraft] = useState(saved);
    const [open, setOpen] = useState(false);
    return (
      <Drawer.Root open={open} swipeDirection="down" onOpenChange={(next) => {
        if (next) setDraft(saved);
        setOpen(next);
      }}>
        <Drawer.Trigger render={<Button>Открыть фильтры</Button>} />
        <Drawer.Portal>
          <Drawer.Viewport className="fixed inset-0 flex items-end">
            <Drawer.Popup className="flex max-h-full w-full flex-col px-6 pt-2 translate-y-(--drawer-swipe-movement-y) transition-transform duration-200 data-starting-style:translate-y-full data-ending-style:translate-y-full data-swiping:duration-0 motion-reduce:duration-0">
              <header className="flex h-[40px] shrink-0 touch-none items-center justify-between">
                <Drawer.Title className="leading-[20px]">Фильтры</Drawer.Title>
                <Drawer.Close render={<IconButton aria-label="Закрыть" color="black" variant="outline" size="md" iconSize={40} icon={<CloseIcon />} />} />
              </header>
              <Drawer.Content className="flex min-h-0 flex-col gap-4 overflow-y-auto overscroll-contain pt-4 pb-6">
                <button type="button" className="flex h-[40px] shrink-0 items-center justify-between border-0 bg-transparent p-0 pr-2 font-sans text-18 font-medium italic text-general-black" onClick={() => setDraft(empty)}>
                  Сбросить <span aria-hidden className={circle} />
                </button>
                <section aria-label="Категории">
                  <h3 className={groupLabel}>Категории</h3>
                  {categories.map((name) => (
                    <label key={name} className={row}>{name}
                      <input className={circle} type="checkbox" checked={draft.categories.includes(name)} onChange={(event) => {
                        const checked = event.target.checked;
                        setDraft(current => ({ ...current, categories: checked
                          ? [...current.categories, name] : current.categories.filter(item => item !== name) }));
                      }} />
                    </label>
                  ))}
                </section>
                <div role="radiogroup" aria-label="Сортировать">
                  <h3 className={groupLabel}>Сортировать</h3>
                  {sortOrders.map((name) => (
                    <label key={name} className={row}>{name}
                      <input className={circle} type="radio" name="budget" checked={draft.sort === name}
                        onChange={() => setDraft(current => ({ ...current, sort: name }))} />
                    </label>
                  ))}
                </div>
                <Button size="xl" radius="base" color="yellow" secondaryColor="black" width={193} className="shrink-0 self-center px-0" onClick={() => {
                  setSaved(draft);
                  setOpen(false);
                }}>Применить фильтры</Button>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Открыть фильтры' });
    const click = (role: 'radio' | 'button' | 'checkbox', name: string) => userEvent.click(screen.getByRole(role, { name }));
    await userEvent.click(trigger);
    expect(await screen.findByRole('checkbox', { name: 'Экология' })).toBeChecked();
    await click('checkbox', 'Медицина');
    await click('radio', 'Бюджет, сначала меньший');
    await click('radio', 'Бюджет, сначала больший');
    expect(screen.getByRole('radio', { name: 'Бюджет, сначала меньший' })).not.toBeChecked();
    await click('button', 'Применить фильтры');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await userEvent.click(trigger);
    expect(screen.getByRole('checkbox', { name: 'Медицина' })).toBeChecked();
    await click('button', 'Сбросить');
    expect(screen.getByRole('checkbox', { name: 'Экология' })).not.toBeChecked();
    await click('button', 'Закрыть');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await userEvent.click(trigger);
    expect(screen.getByRole('radio', { name: 'Бюджет, сначала больший' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Медицина' })).toBeChecked();
    await click('button', 'Сбросить');
    await click('checkbox', 'Экология');
    await click('button', 'Применить фильтры');
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await userEvent.click(trigger);
  },
};
