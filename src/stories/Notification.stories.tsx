import type { Meta, StoryObj } from '@storybook/react';
import { Notification } from '../components';
import { Icon } from '../icons';

const meta: Meta<typeof Notification> = {
  title: 'Components/Notification',
  component: Notification,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Notification>;

const user1 = { name: 'Имя пользователя' };
const user2 = { name: 'Имя пользователя 2' };
const moderateUser = { name: 'Имя Пользователя', avatar: '' };

const ACTION_TEXT = 'оценивает ваш комментарий/проблему/характеристику';
const TITLE = 'Заголовок и ссылка';

// —— Pattern A ——

export const LikeOneUser: Story = {
  args: { type: 'like', users: [user1], actionText: ACTION_TEXT, title: TITLE, titleHref: '#' },
};

export const LikeTwoUsers: Story = {
  args: { type: 'like', users: [user1, user2], actionText: ACTION_TEXT.replace('оценивает', 'оценивают'), title: TITLE, titleHref: '#' },
};

export const LikeMore: Story = {
  args: { type: 'like', users: [user1], extraCount: 33, actionText: ACTION_TEXT.replace('оценивает', 'оценивают'), title: TITLE, titleHref: '#' },
};

export const Favorite: Story = {
  args: { type: 'favorite', users: [user1], actionText: 'добавляет в избранное ваш комментарий/проблему/характеристику', title: TITLE, titleHref: '#' },
};

export const Knock: Story = {
  args: { type: 'knock', users: [user1], actionText: 'приглашает вас к обсуждению', title: TITLE, titleHref: '#' },
};

export const Comment: Story = {
  args: { type: 'comment', users: [user1], actionText: 'комментирует ваш комментарий/проблему/характеристику', title: TITLE, titleHref: '#' },
};

export const News: Story = {
  args: {
    type: 'news',
    users: [user1],
    actionText: 'комментирует/добавляет решение/проблему/характеристику',
    title: TITLE,
    titleHref: '#',
  },
};

// —— Moderate ——

const MODERATE_BODY = `Уважаемый Имя пользователя !
Вы нарушили правила площадки Заголовок правила и вам выносится предупреждение.
Это первое предупреждение. Три предупреждения приводят к бану на сайте. Подробнее о правилах нашей площадки читайте здесь:`;

export const ModerateError: Story = {
  args: {
    type: 'moderate',
    variant: 'error',
    users: [moderateUser],
    karma: 'Значение кармы',
    date: '1 Января 2025 в 12:00',
    body: MODERATE_BODY,
    ruleTitle: 'Ссылка на правило площадки',
    ruleHref: '#',
  },
};

export const ModerateOffence: Story = {
  args: {
    type: 'moderate',
    variant: 'offence',
    users: [moderateUser],
    karma: 'Значение кармы',
    date: '1 Января 2025 в 12:00',
    body: MODERATE_BODY,
    ruleTitle: 'Ссылка на правило площадки',
    ruleHref: '#',
  },
};

// —— Contact ——

export const Contact: Story = {
  args: {
    type: 'contact',
    users: [moderateUser],
    karma: 'Значение кармы',
    date: '1 Января 2025 в 12:00',
    body: 'Имя Пользователя предлагает пообщаться вне платформы и оставляет свои контакты.\nЕсли хотите продолжить общение, можете написать этому человеку напрямую или отправить свой контакт в ответ.',
  },
};

// —— Platform ——

const PLATFORM_BODY = 'Текст оповещения от платформы. Здесь может быть любая важная информация для пользователя.';

export const Platform: Story = {
  args: {
    type: 'platform',
    platformLogo: <Icon.Logo />,
    users: [{ name: 'Имя Пользователя' }],
    karma: 'Значение кармы',
    date: '1 Января 2025 в 12:00',
    body: PLATFORM_BODY,
  },
};

// —— Все типы рядом ——

export const AllTypes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 600 }}>
      <Notification type="like"     users={[user1]}        actionText={ACTION_TEXT} title={TITLE} titleHref="#" />
      <Notification type="like"     users={[user1, user2]} actionText={ACTION_TEXT.replace('оценивает','оценивают')} title={TITLE} titleHref="#" />
      <Notification type="like"     users={[user1]}        extraCount={33} actionText={ACTION_TEXT.replace('оценивает','оценивают')} title={TITLE} titleHref="#" />
      <Notification type="favorite" users={[user1]}        actionText="добавляет в избранное" title={TITLE} titleHref="#" />
      <Notification type="knock"    users={[user1]}        actionText="приглашает вас к обсуждению" title={TITLE} titleHref="#" />
      <Notification type="comment"  users={[user1]}        actionText="комментирует" title={TITLE} titleHref="#" />
      <Notification type="moderate" variant="error"   users={[moderateUser]} karma="Карма" date="1 Янв 2025" body={MODERATE_BODY} ruleTitle="Ссылка на правило" ruleHref="#" />
      <Notification type="moderate" variant="offence" users={[moderateUser]} karma="Карма" date="1 Янв 2025" body={MODERATE_BODY} ruleTitle="Ссылка на правило" ruleHref="#" />
      <Notification type="contact"  users={[moderateUser]} karma="Карма" date="1 Янв 2025" body="Имя Пользователя предлагает пообщаться вне платформы." />
      <Notification type="platform" platformLogo={<Icon.Logo />} users={[{ name: 'Имя Пользователя' }]} karma="Значение кармы" date="1 Янв 2025 в 12:00" body="Текст оповещения от платформы." />
    </div>
  ),
};
