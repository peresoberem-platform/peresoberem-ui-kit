import type { ComponentProps } from 'react';
import { useArgs, useRef } from 'storybook/preview-api';
import { iconColors } from '../../icons/color';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';
import { Accordion } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Accordion.Root,
  tags: ['autodocs', 'beta'],
  parameters: { docs: { source: { type: 'code' }, description: { component: [
    'Группа раскрывающихся секций. Каждая часть сохраняет props Base UI, включая ref, render, className и style с доступом к состоянию.',
    '| Часть | Пропсы и назначение |',
    '| --- | --- |',
    '| Root | value и onValueChange управляют массивом раскрытых секций. defaultValue задаёт начальный массив. multiple, disabled, keepMounted, hiddenUntilFound, orientation и loopFocus передаются в Base UI. gap задаёт расстояние в шагах темы, radius — внешний контур, iconRotation — угол 90 или 180 (по умолчанию 180). |',
    '| Item | value идентифицирует секцию, disabled отключает её, onOpenChange получает состояние и детали события. |',
    '| Header | color задаёт фон, secondaryColor — цвет текста, radius — локальное скругление. |',
    '| Trigger | Кнопка принимает nativeButton и children. Поместите свою иконку до или после текста и задайте ей rotate: var(--accordion-icon-rotation). |',
    '| Panel | Содержит ответ. radius задаёт локальное скругление, keepMounted и hiddenUntilFound переопределяют параметры группы. |',
  ].join('\n').replace('\n|', '\n\n|') } } },
} satisfies Meta<typeof Accordion.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stages: Story = {
  render: () => {
    const stages = [
      { color: 'black', title: 'Обсуждение' },
      { color: 'yellow', title: 'Доработка' },
      { color: 'grey', title: 'Голосование' },
      { color: 'grey', title: 'Итоги' },
    ] as const;
    return <Accordion.Root defaultValue={[3]} className="w-full max-w-[340px] shadow-raised" radius="large">
      {stages.map(({ color, title }, index) => <Accordion.Item key={title} value={index + 1}>
        <Accordion.Header color={color} secondaryColor={color === 'yellow' ? 'black' : 'white'}>
          <Accordion.Trigger className="min-h-8 font-medium">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ rotate: 'var(--accordion-icon-rotation)' }}>
              <circle cx="10" cy="10" r="10" fill="currentColor" />
              <path d="M4 13h12L10 5z" fill={`var(--color-general-${color})`} />
            </svg>
            Этап {index + 1}
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>
          <div className="box-border min-h-[360px] bg-general-white px-8 py-4 text-general-grey">
          <strong>{title}</strong><hr className="my-3 w-8" />
          <p>Этап начнётся и вся информация по нему появится:</p>
          <strong className="rounded-base bg-general-grey px-2 py-1 text-general-white">1-го октября 2026</strong>
          </div>
        </Accordion.Panel>
      </Accordion.Item>)}
    </Accordion.Root>;
  },
  play: async ({ canvas, userEvent }) => {
    const third = canvas.getByRole('button', { name: 'Этап 3' });
    await waitFor(() => expect(third.firstElementChild).toHaveStyle({ rotate: '180deg' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Этап 2' }));
    await expect(third).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getByText('Доработка')).toBeVisible();
    await userEvent.click(third);
  },
};

export const FAQ: Story = {
  render: () => {
    const questions = [
      ['Как присоединиться к «Пересоберём»?', 'Чтобы присоединиться к обсуждениям, нужно зарегистрироваться на платформе. После регистрации можно создать новую проблему или дополнить уже опубликованную, предложить собственное решение или присоединиться к доработке существующего.\n\nВключаться можно постепенно и в удобном для себя объеме: начать с одного комментария, заполнять карточки, когда появятся время или новые мысли. На платформе есть подсказки и обучение.'],
      ['Нужно ли быть экспертом?', 'Можно начать со своего опыта и наблюдений.'],
      ['А если я не хочу ни с кем договариваться?', 'Вы можете читать обсуждения и возвращаться к ним позже.'],
      ['Я не понимаю, как работает платформа', 'Начните с подсказок в карточке обсуждения.'],
    ];
    return <Accordion.Root defaultValue={[0]} gap={4} iconRotation={90} className="w-full max-w-[700px] rounded-none">
      {questions.map(([question, answer], index) => <Accordion.Item key={question} value={index}
        className="overflow-clip rounded-base border-rule border-solid border-general-white data-open:border-general-yellow">
        <Accordion.Header color="greyLight" secondaryColor="black" className={({ open }) => open ? 'bg-general-yellow' : ''}>
          <Accordion.Trigger className="min-h-14 justify-between px-8 text-left">
            {question}
            <svg aria-hidden="true" width="26" height="32" viewBox="0 0 26 32" className="shrink-0" style={{ rotate: 'var(--accordion-icon-rotation)' }}>
              <path d="m5 3 3-2 15 15L8 31l-3-3 12-12z" fill="none" stroke="currentColor" strokeLinejoin="round" />
            </svg>
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel className="bg-general-white text-general-black">
          <div className="whitespace-pre-line px-8 py-7">{answer}</div>
        </Accordion.Panel>
      </Accordion.Item>)}
    </Accordion.Root>;
  },
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getAllByRole('button')[0];
    await waitFor(() => expect(first.lastElementChild).toHaveStyle({ rotate: '90deg' }));
    const panel = canvas.getByRole('region');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    await expect(panel).toHaveStyle({ transitionDuration: reducedMotion ? '0s' : '0.2s' });
    const header = canvas.getAllByRole('heading')[0];
    await expect(header).toHaveStyle({ backgroundColor: 'rgb(252, 215, 87)' });
    await userEvent.click(first);
    await waitFor(() => expect(first.lastElementChild).toHaveStyle({ rotate: '0deg' }));
    await expect(header).not.toHaveStyle({ backgroundColor: 'rgb(252, 215, 87)' });
    await userEvent.click(first);
  },
};

type ControlledArgs = ComponentProps<typeof Accordion.Root<number>> & {
  color: ComponentProps<typeof Accordion.Header>['color'];
  secondaryColor: ComponentProps<typeof Accordion.Header>['secondaryColor'];
  headerRadius: ComponentProps<typeof Accordion.Header>['radius'];
  panelRadius: ComponentProps<typeof Accordion.Panel>['radius'];
};

const radii = ['small', 'base', 'large', 'circle'];
const localRadii = ['none', ...radii];

export const Controlled: StoryObj<ControlledArgs> = {
  args: {
    value: [], multiple: true, disabled: false, gap: 2, iconRotation: 180,
    radius: 'large', headerRadius: 'small', panelRadius: 'base',
    color: 'black', secondaryColor: 'white', onValueChange: fn(),
  },
  argTypes: {
    value: { control: 'check', options: [1, 2, 3] },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    gap: { control: { type: 'number', min: 0, step: 1 } },
    iconRotation: { control: 'inline-radio', options: [90, 180] },
    radius: { control: 'select', options: radii },
    headerRadius: { control: 'select', options: localRadii },
    panelRadius: { control: 'select', options: localRadii },
    color: { control: 'select', options: iconColors },
    secondaryColor: { control: 'select', options: iconColors },
  },
  parameters: { controls: { include: [
    'value', 'multiple', 'disabled', 'gap', 'iconRotation', 'radius',
    'headerRadius', 'panelRadius', 'color', 'secondaryColor',
  ] } },
  render: function ControlledExample({ color, secondaryColor, headerRadius, panelRadius, onValueChange, ...root }) {
    const [, updateArgs] = useArgs<ControlledArgs>();
    const triggerRef = useRef<HTMLElement | null>(null);
    return <>
      <button onClick={() => updateArgs({ value: [3] })}>Открыть последнюю секцию</button>
      <Accordion.Root {...root} data-testid="group" keepMounted
        onValueChange={(next, details) => { updateArgs({ value: next }); onValueChange?.(next, details); }}>
        {[1, 2, 3].map(id => <Accordion.Item key={id} value={id} disabled={id === 2}>
          <Accordion.Header render={<h2 />} radius={headerRadius} color={color} secondaryColor={secondaryColor}>
            <Accordion.Trigger ref={id === 1 ? triggerRef : undefined}
              className={({ open }) => open ? 'font-bold' : ''}
              style={({ open }) => ({ textDecoration: open ? 'underline' : undefined })}>
              <span aria-hidden="true" style={{ rotate: 'var(--accordion-icon-rotation)' }}>▴</span>
              Раздел {id}
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel radius={panelRadius} hiddenUntilFound={id === 3}>Содержимое {id}</Accordion.Panel>
        </Accordion.Item>)}
      </Accordion.Root>
    </>;
  },
  play: async ({ canvas, userEvent, args }) => {
    const first = canvas.getByRole('button', { name: 'Раздел 1' });
    await expect(canvas.getByRole('button', { name: 'Раздел 2' })).toBeDisabled();
    await expect(canvas.getByText('Содержимое 1')).not.toBeVisible();
    await expect(canvas.getByText('Содержимое 3')).toHaveAttribute('hidden', 'until-found');
    canvas.getByRole('button', { name: 'Открыть последнюю секцию' }).focus();
    await userEvent.tab();
    await expect(first).toHaveFocus();
    await expect(first).toHaveStyle({ outlineStyle: 'solid', outlineOffset: '-2px' });
    await expect(canvas.getByTestId('group')).toHaveStyle({ gap: '10px', borderRadius: '20px' });
    await expect(canvas.getAllByRole('heading', { level: 2 })[0]).toHaveStyle({ borderRadius: '5px' });
    await expect(canvas.getByText('Содержимое 3')).toHaveStyle({ borderRadius: '10px' });
    await userEvent.keyboard('{Enter}');
    await expect(args.onValueChange).toHaveBeenCalledWith([1], expect.objectContaining({ reason: 'trigger-press' }));
  },
};
