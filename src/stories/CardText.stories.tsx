import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  CardText,
  CARD_TEXT_VARIANTS,
  cardTextAttributeEmphasis,
  type CardTextVariant,
} from '../components';

const longProblemText =
  'Организации, от модель количественный а постоянный сфера повседневная высшего и соответствующий сложившаяся рост эксперимент структура от участниками показывает, дальнейших развития.';

const meta = {
  title: 'Cards/CardText',
  component: CardText,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: CARD_TEXT_VARIANTS },
  },
} satisfies Meta<typeof CardText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'titleM',
    children: 'Пример текста',
  },
};

const label = (v: CardTextVariant) => (
  <span style={{ fontSize: 11, color: '#888', display: 'block', marginBottom: 4 }}>{v}</span>
);

export const AllVariants: Story = {
  args: {
    variant: 'titleM',
    children: 'Пример текста',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 520 }}>
      <div>
        {label('titleL')}
        <CardText variant="titleL">Проблема дворов</CardText>
      </div>
      <div>
        {label('titleM')}
        <CardText variant="titleM">Школьники</CardText>
      </div>
      <div>
        {label('titleS')}
        <CardText variant="titleS">Описание</CardText>
      </div>
      <div>
        {label('variant')}
        <CardText variant="variant">Последствия</CardText>
      </div>
      <div>
        {label('placeholderLight')}
        <CardText variant="placeholderLight">Последствия</CardText>
      </div>
      <div>
        {label('placeholderBold')}
        <CardText variant="placeholderBold">Последствия</CardText>
      </div>
      <div>
        {label('textProblem')}
        <CardText variant="textProblem" lineClamp={4}>
          {longProblemText}
        </CardText>
      </div>
      <div>
        {label('textProblemCompact')}
        <CardText variant="textProblemCompact" lineClamp={4}>
          {longProblemText}
        </CardText>
      </div>
      <div>
        {label('textAttribute')}
        <CardText variant="textAttribute">
          Организации, от модель количественный а постоянный сфера{' '}
          <span className={cardTextAttributeEmphasis}>повседневная</span> высшего и соответствующий сложившаяся рост
          эксперимент структура.
        </CardText>
      </div>
    </div>
  ),
};
