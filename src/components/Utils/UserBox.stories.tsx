import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import EditIcon from '@peresoberem-platform/ui-kit/icons/Edit';
import { Avatar, IconButton, UserBox } from '@peresoberem-platform/ui-kit';

const meta = {
  component: UserBox,
  parameters: {
    layout: 'padded',
    docs: {
      source: { type: 'dynamic' },
      description: {
        component:
          'avatar — готовый аватар. icon — Icon, IconBadge или IconButton, прижат к правому краю. name — имя, обрезается многоточием, в том числе при sm. karma — карма. dateTime — дата. Между соседями одной строки синяя точка по центру букв. size — md (по умолчанию) или sm: sm прячет карму и дату. layout — stacked (по умолчанию: дата под именем и справа от аватара) или inline (шире 767px дата в одной строке с именем). Незаданный слот не рисуется. Фон прозрачный.',
      },
    },
  },
  tags: ['autodocs', 'beta'],
  args: {
    size: 'md',
    layout: 'stacked',
  },
  argTypes: {
    size: { control: 'radio', options: ['md', 'sm'] },
    layout: { control: 'radio', options: ['stacked', 'inline'] },
    avatar: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof UserBox>;

export default meta;
type Story = StoryObj<typeof meta>;

const dateTime = 'День Месяц Год в Час:Минута';
const longName = 'Очень длинное имя пользователя, которое не помещается в строку';
const avatar = <Avatar name="Имя Пользователя" size="md" />;
const icon = <IconButton size="xs" variant="outline" icon={<EditIcon />} aria-label="Редактировать" />;

const base = {
  name: 'Имя Пользователя',
  dateTime,
  avatar,
} as const;

export const Default: Story = {
  args: base,
};

export const WithIcon: Story = {
  args: {
    ...base,
    icon,
  },
};

export const WithKarma: Story = {
  args: {
    ...base,
    karma: 'Значение карма',
  },
};

export const NoDate: Story = {
  args: {
    name: 'Имя Пользователя',
    avatar,
  },
};

export const NoAvatar: Story = {
  args: {
    name: 'Имя Пользователя',
    dateTime,
  },
};

export const Inline: Story = {
  args: {
    ...base,
    karma: 'Значение карма',
    layout: 'inline',
  },
};

export const LongName: Story = {
  args: {
    ...base,
    name: longName,
    icon,
  },
  render: (args) => (
    <div style={{ width: 280 }}>
      <UserBox {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const name = canvas.getByText(longName);
    const edit = canvas.getByRole('button', { name: 'Редактировать' });
    const date = canvas.getByText(dateTime);
    const nameBox = name.getBoundingClientRect();
    const iconBox = edit.getBoundingClientRect();
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
    await expect(date.getBoundingClientRect().left).toBeGreaterThan(16);
    await expect(Math.abs(nameBox.top + nameBox.height / 2 - (iconBox.top + iconBox.height / 2))).toBeLessThan(2);
  },
};

export const Small: Story = {
  args: {
    ...base,
    size: 'sm',
    karma: 'Значение карма',
    avatar: <Avatar name="Имя Пользователя" size="sm" />,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Значение карма')).toBeNull();
    await expect(canvas.queryByText(dateTime)).toBeNull();
    await expect(canvas.getByText('Имя Пользователя')).toBeVisible();
  },
};

export const SmallLongName: Story = {
  args: {
    size: 'sm',
    name: longName,
    avatar: <Avatar name="Имя" size="sm" />,
    icon,
  },
  render: (args) => (
    <div style={{ width: 180 }}>
      <UserBox {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const name = canvas.getByText(longName);
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth);
    await expect(canvas.getByRole('button', { name: 'Редактировать' })).toBeVisible();
  },
};
