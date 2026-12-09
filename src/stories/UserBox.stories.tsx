import type { Meta, StoryObj } from '@storybook/react-vite';

import { UserBox } from '../components';

const meta = {
  title: 'User/UserBox',
  component: UserBox,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'radio', options: ['default', 'problem', 'solution'] },
    variant: { control: 'radio', options: ['default', 'inprocess', 'list'] },
    actionType: { control: 'radio', options: ['favorite', 'edit'] },
    actionState: { control: 'radio', options: ['base', 'hover', 'touched'] },
    avatarVariant: { control: 'radio', options: ['default', 'anotherColor'] },
  },
} satisfies Meta<typeof UserBox>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultDate = (
  <>
    День Месяц Год в <span style={{ whiteSpace: 'nowrap' }}>Час:Минута</span>
  </>
);

export const Created: Story = {
  args: {
    userName: 'Имя Пользователя',
    date: defaultDate,
    variant: 'default',
  },
};

export const Inprocess: Story = {
  args: {
    userName: 'Имя Пользователя',
    variant: 'inprocess',
  },
};

export const Public: Story = {
  args: {
    userName: 'Имя Пользователя',
    date: defaultDate,
    variant: 'default',
    tone: 'problem',
    actionType: 'favorite',
  },
};

export const PublicOwn: Story = {
  args: {
    userName: 'Имя Пользователя',
    date: defaultDate,
    variant: 'default',
    tone: 'solution',
    actionType: 'edit',
  },
};

export const List: Story = {
  args: {
    userName: 'Имя Пользователя',
    variant: 'list',
    links: [
      { id: 'value', label: 'Значение', href: '#' },
      { id: 'karma', label: 'карма', href: '#' },
    ],
  },
};

export const Showcase: Story = {
  args: {
    userName: 'Имя Пользователя',
  },
  render: () => (
    <div style={{ display: 'grid', gap: 10 }}>
      <UserBox userName="Имя Пользователя" date={defaultDate} />
      <UserBox userName="Имя Пользователя" variant="inprocess" />
      <UserBox userName="Имя Пользователя" date={defaultDate} tone="problem" actionType="favorite" />
      <UserBox userName="Имя Пользователя" date={defaultDate} tone="solution" actionType="edit" />
      <UserBox
        userName="Имя Пользователя"
        variant="list"
        links={[
          { id: 'value', label: 'Значение', href: '#' },
          { id: 'karma', label: 'карма', href: '#' },
        ]}
      />
    </div>
  ),
};
