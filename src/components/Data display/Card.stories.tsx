import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { useState } from 'react';
import Comments from '@peresoberem-platform/ui-kit/icons/Comments';
import Like from '@peresoberem-platform/ui-kit/icons/Like';
import Doublelike from '@peresoberem-platform/ui-kit/icons/Doublelike';
import Dislike from '@peresoberem-platform/ui-kit/icons/Dislike';
import Favorite from '@peresoberem-platform/ui-kit/icons/Favorite';
import Minus from '@peresoberem-platform/ui-kit/icons/Minus';
import Plus from '@peresoberem-platform/ui-kit/icons/Plus';
import Money from '@peresoberem-platform/ui-kit/icons/Money';
import { Badge, Button, Card, CounterBadge, Flex, Grid, IconButton, TextLink, UserBox } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Card.Root,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: { source: { type: 'dynamic' }, description: { component:
      'Card.Root задаёт поверхность (variant, radius, stroke, backgroundColor, color) и раскладку (direction, gap, padding). Card.Section группирует детей и принимает direction, gap и padding. Шаг gap и padding равен 5px. Padding задаёт общий отступ со всех сторон. Для разных сторон передайте классы через className. Card.Title принимает as (h1–h6, по умолчанию h2) и color. Card.Description выводит абзац с необязательным color. Текст наследует цвет карточки.' } },
  },
  render: args => (
    <Card.Root {...args} data-testid="card">
      <Card.Section gap={1} padding={3}>
        <Card.Title>Городская мастерская</Card.Title>
        <Card.Description>Практикум по проектированию общественных пространств.</Card.Description>
      </Card.Section>
    </Card.Root>
  ),
} satisfies Meta<typeof Card.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toBeVisible();
    const style = getComputedStyle(canvas.getByTestId('card'));
    await expect(style.backgroundColor).toBe('rgb(255, 255, 255)');
    await expect(style.boxShadow).toBe('none');
  },
};

export const Outline: Story = {
  args: { variant: 'outline', stroke: true },
  play: async ({ canvas }) => {
    const style = getComputedStyle(canvas.getByTestId('card'));
    await expect(style.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    await expect(style.borderTopStyle).toBe('solid');
  },
};

export const Elevated: Story = {
  args: { variant: 'elevated', backgroundColor: 'blueLight', gap: 2, direction: 'row' },
  render: args => (
    <Card.Root {...args} data-testid="card">
      <Card.Section padding={2}>12 мая</Card.Section>
      <Card.Section gap={1} padding={2} data-testid="details">
        <Card.Title as="h3">Открытая встреча</Card.Title>
        <Card.Description>Начало в 18:00</Card.Description>
      </Card.Section>
    </Card.Root>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 3 })).toBeVisible();
    await expect(canvas.getByTestId('card')).toHaveStyle({ flexDirection: 'row', gap: '10px' });
    await expect(canvas.getByTestId('details')).toHaveStyle({ gap: '5px', padding: '10px' });
    await expect(getComputedStyle(canvas.getByTestId('card')).boxShadow).toContain('6px');
  },
};

export const Usage: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: function UsageGallery() {
    const projectTitle = 'Архитектурное решение дворов';
    const projectText = 'Предлагаем соединить три двора пешеходной дорожкой. У входов появятся скамейки и освещение, а у детской площадки — сад с дождевым поливом.';

    const reasons = [
      'Пешеходные маршруты сложились после строительства домов. Существующие дорожки ведут к подъездам, а кратчайший путь к остановке проходит по газону.',
      'Вода с парковки стекает к тропинке. Ливневый сток находится выше уровня грунта, поэтому после дождя вода остаётся на пути несколько дней.',
      'Фонари освещают въезды во дворы. На участке между домами свет перекрывают деревья, и вечером жители выбирают более длинный путь.',
    ];

    function downloadCalendar() {
      const event = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UI Kit//Card Usage//RU', 'BEGIN:VEVENT',
        'UID:courtyard-vote@ui-kit.example', 'DTSTAMP:20261001T000000Z', 'DTSTART;VALUE=DATE:20261008',
        'SUMMARY:Завершение голосования', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
      const url = URL.createObjectURL(new Blob([event], { type: 'text/calendar' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'courtyard-vote.ics';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    const [expanded, setExpanded] = useState(false);
    const [amount, setAmount] = useState(0);

    return (
      <div className="@container mx-auto box-border w-full max-w-[1100px] p-2">
        <Grid gap={4} alignItems="start" justifyContent="center" className="grid-cols-[minmax(0,1fr)] @[700px]:grid-cols-[repeat(2,340px)] @[1060px]:grid-cols-[repeat(3,340px)]">
          <Card.Root variant="elevated" radius="small" padding={2} className="h-[340px] w-[340px] max-w-full justify-between"
            style={{ boxShadow: '0 0 4px color-mix(in srgb, var(--color-general-black) 25%, transparent)' }}>
            <UserBox
              name="Алекс Угрюмый"
              dateTime="12 апреля в 10:30"
              avatar={<span aria-hidden className="inline-grid size-8 place-items-center rounded-circle bg-general-blue-light">АУ</span>}
              icon={<Favorite />}
            />
            <Card.Section gap={2} className="min-h-[225px]">
              <Card.Title>Проблема дворов</Card.Title>
              <Card.Description className="font-light">Между домами нет удобного прохода. После дождя жители обходят лужи по проезжей части, а вечером дорожку почти не видно.</Card.Description>
            </Card.Section>
            <Card.Section gap={1}>
              <Badge className="self-start" size="xs" color="greyLight">Социально</Badge>
              <Flex align="center" gap={1}>
                <CounterBadge size="xs" variant="outline" color="black" value={12} icon={<Like />} />
                <CounterBadge size="xs" variant="outline" color="black" value={4} icon={<Doublelike />} />
                <CounterBadge size="xs" variant="outline" color="black" value={1} icon={<Dislike />} />
                <CounterBadge className="ml-auto" size="xs" variant="outline" color="black" value={3} icon={<Comments />} />
              </Flex>
            </Card.Section>
          </Card.Root>

          <Card.Root variant="elevated" radius="small" padding={2} gap={1} className="w-[340px] max-w-full">
            <UserBox
              name="Алекс Угрюмый"
              dateTime="12 апреля в 10:30"
              avatar={<span aria-hidden className="inline-grid size-8 place-items-center rounded-circle bg-general-blue-light">АУ</span>}
              icon={<Favorite />}
            />
            <Card.Section className={expanded ? '' : 'h-[255px] overflow-hidden'}>
              <Card.Title>Причины возникновения</Card.Title>
              {reasons.map((reason, index) => (
                <Card.Section key={reason} className="shrink-0">
                  <i>№ {index + 1}</i>
                  <Card.Description className="font-light">{reason}</Card.Description>
                </Card.Section>
              ))}
            </Card.Section>
            <TextLink component="button" hideIcon color="black" className="self-start" aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}>{expanded ? 'Свернуть' : 'Читать далее'}</TextLink>
          </Card.Root>

          <Card.Root variant="elevated" radius="small" gap={4} className="w-[340px] max-w-full px-2 pt-2 pb-4" data-testid="project-card">
            <Card.Section gap={2}>
              <UserBox
                name="Алекс Угрюмый"
                dateTime="12 апреля в 10:30"
                avatar={<span aria-hidden className="inline-grid size-8 place-items-center rounded-circle bg-general-blue-light">АУ</span>}
                icon={<Favorite />}
              />
              <div aria-hidden className="shrink-0 rounded-small bg-general-grey-light aspect-[320/169] w-full" />
              <Card.Title>{projectTitle}</Card.Title>
              <Card.Description>{projectText}</Card.Description>
            </Card.Section>
            <TextLink href="#project-discussion" className="self-end" iconPosition="end">Обсуждение проекта</TextLink>
            <Flex justify="space-between" gap={2}>
              <Card.Section gap={1} className="items-start">
                <CounterBadge value={500} icon={<Money />} iconPosition="end" />
                <Card.Description className="italic">Бюджет проекта</Card.Description>
              </Card.Section>
              <Card.Description className="max-w-32 text-right italic">Голосование продлится до 8 октября. Ожидайте!</Card.Description>
            </Flex>
            <Button className="self-center" size="sm" onClick={downloadCalendar}>Добавить в календарь</Button>
          </Card.Root>

          <Card.Root variant="elevated" radius="small" padding={2} gap={2} className="w-full max-w-[700px] @[700px]:col-span-2" data-testid="ballot">
            <UserBox
              name="Алекс Угрюмый"
              dateTime="12 апреля в 10:30"
              avatar={<span aria-hidden className="inline-grid size-8 place-items-center rounded-circle bg-general-blue-light">АУ</span>}
              icon={<Favorite />}
            />
            <Flex wrap="wrap" gap={2}>
              <div aria-hidden className="shrink-0 rounded-small bg-general-grey-light size-[150px]" />
              <Card.Section gap={2} className="min-w-0 flex-[1_1_240px] justify-between">
                <Card.Title>{projectTitle}</Card.Title>
                <Card.Description>{projectText}</Card.Description>
                <TextLink href="#project-discussion" className="self-end" iconPosition="end">Обсуждение проекта</TextLink>
              </Card.Section>
              <Card.Section gap={4} className="items-end">
                <Card.Section gap={1} className="items-start">
                  <CounterBadge value={500} icon={<Money />} iconPosition="end" />
                  <Card.Description className="italic">Бюджет проекта</Card.Description>
                </Card.Section>
                <Card.Section className="items-end pt-1" data-testid="contribution">
                  <Flex align="center" gap={1}>
                    <IconButton size="xs" aria-label="Уменьшить взнос" disabled={!amount} icon={<Minus />} onClick={() => setAmount(amount - 1)} />
                    <output aria-label="Сумма взноса">{amount}</output>
                    <IconButton size="xs" aria-label="Увеличить взнос" icon={<Plus />} onClick={() => setAmount(amount + 1)} />
                  </Flex>
                  <Card.Description className="italic">Ваш взнос</Card.Description>
                </Card.Section>
              </Card.Section>
            </Flex>
          </Card.Root>
        </Grid>
        <section id="project-discussion" aria-label="Обсуждение проекта" tabIndex={-1} className="hidden target:block py-4">
          <h3>Обсуждение проекта</h3>
          <p>Комментариев пока нет.</p>
        </section>
      </div>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const links = canvas.getAllByRole('link', { name: 'Обсуждение проекта' });
    await expect(links).toHaveLength(2);
    for (const link of links) await expect(link).toHaveAttribute('href', '#project-discussion');
    await expect(canvas.getAllByRole('heading', { level: 2 })).toHaveLength(4);
    await expect(canvas.getByTestId('project-card')).toHaveStyle({ padding: '10px 10px 20px' });
    await expect(canvas.getByTestId('ballot')).toHaveStyle({ padding: '10px' });
    await expect(canvas.getByTestId('contribution')).toHaveStyle({ paddingTop: '5px' });
    await userEvent.click(canvas.getByRole('button', { name: 'Читать далее' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Свернуть' }));
    await expect(canvas.getByRole('button', { name: 'Читать далее' })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: 'Увеличить взнос' }));
    await expect(canvas.getByLabelText('Сумма взноса')).toHaveTextContent('1');
    const decrease = canvas.getByRole('button', { name: 'Уменьшить взнос' });
    await userEvent.click(decrease);
    await expect(canvas.getByLabelText('Сумма взноса')).toHaveTextContent('0');
    await expect(decrease).toBeDisabled();
  },
};
