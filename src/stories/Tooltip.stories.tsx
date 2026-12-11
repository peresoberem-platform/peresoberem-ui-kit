import { useState, type ComponentProps, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tooltip, TOOLTIP_ARROWS, type TooltipArrow } from '../index';

import demoStyles from './TooltipHoverDemo.module.scss';

type TooltipHoverAnchorProps = {
  arrow: TooltipArrow;
  label?: string;
  children: ReactNode;
};

function TooltipHoverAnchor({ arrow, label = 'Наведите курсор', children }: TooltipHoverAnchorProps) {
  const [visible, setVisible] = useState(false);

  const show = () => setVisible(true);
  const hide = () => setVisible(false);

  const layerClass =
    arrow === 'bottom'
      ? demoStyles.tooltipAbove
      : arrow === 'none'
        ? demoStyles.tooltipBelowNone
        : demoStyles.tooltipBelow;

  return (
    <div
      className={demoStyles.anchorWrap}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <span className={demoStyles.anchor} tabIndex={0}>
        {label}
      </span>
      {visible && (
        <div className={[demoStyles.tooltipLayer, layerClass].join(' ')}>
          <Tooltip arrow={arrow}>{children}</Tooltip>
        </div>
      )}
    </div>
  );
}

const meta = {
  title: 'Typography/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  tags: ['autodocs', 'deprecated'],
  argTypes: {
    arrow: { control: 'radio', options: TOOLTIP_ARROWS },
  },
  args: {
    arrow: 'top',
    children: 'Заголовок подсказки',
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const ArrowTop: Story = {
  args: { arrow: 'top', children: 'Заголовок подсказки' },
};

export const ArrowBottom: Story = {
  args: { arrow: 'bottom', children: 'Заголовок подсказки' },
};

export const NoArrow: Story = {
  args: { arrow: 'none', children: 'Заголовок подсказки' },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48, alignItems: 'center', padding: 32 }}>
      <Tooltip arrow="top">Заголовок подсказки</Tooltip>
      <Tooltip arrow="bottom">Заголовок подсказки</Tooltip>
      <Tooltip arrow="none">Заголовок подсказки</Tooltip>
    </div>
  ),
};

export const OnHover: StoryObj<ComponentProps<typeof Tooltip> & { label?: string }> = {
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'Подсказка появляется при наведении или фокусе на якорь (Tab).',
      },
    },
  },
  args: {
    arrow: 'top',
    children: 'Заголовок подсказки',
  },
  argTypes: {
    label: { control: 'text' },
  },
  render: ({ arrow, children, label }) => (
    <div className={demoStyles.scene}>
      <TooltipHoverAnchor arrow={arrow ?? 'top'} label={label}>
        {children}
      </TooltipHoverAnchor>
    </div>
  ),
};

export const OnHoverAllArrows: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div className={demoStyles.allGrid}>
      <TooltipHoverAnchor arrow="top" label="Стрелка сверху">
        Подсказка под элементом
      </TooltipHoverAnchor>
      <TooltipHoverAnchor arrow="bottom" label="Стрелка снизу">
        Подсказка над элементом
      </TooltipHoverAnchor>
      <TooltipHoverAnchor arrow="none" label="Без стрелки">
        Без указателя
      </TooltipHoverAnchor>
    </div>
  ),
};

export const LongText: Story = {
  args: {
    arrow: 'top',
    children:
      'Длинный текст подсказки, который переносится на несколько строк внутри ограничения по ширине',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 200 }}>
        <Story />
      </div>
    ),
  ],
};
