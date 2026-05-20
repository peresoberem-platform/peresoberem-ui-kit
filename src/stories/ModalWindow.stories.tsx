import type { Meta, StoryObj } from '@storybook/react-vite';

import { ModalWindow, modalWindowPresets } from '../components/ModalWindow';

const meta = {
  title: 'Components/ModalWindow',
  component: ModalWindow,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Ширина по viewport: **160px** (мобилка) → **260px** (≥768px) → **340px** (≥1280px). Меняйте размер окна Storybook, чтобы увидеть переключение.',
      },
    },
  },
} satisfies Meta<typeof ModalWindow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: modalWindowPresets.oneText,
};

export const OneText: Story = {
  args: modalWindowPresets.oneText,
};

export const TextWithTitle: Story = {
  args: modalWindowPresets.textWithTitle,
};

export const TextWithLink: Story = {
  args: modalWindowPresets.textWithLink,
};

export const Ok: Story = {
  args: modalWindowPresets.ok,
};

export const Choose: Story = {
  args: modalWindowPresets.choose,
};

export const ThreeText: Story = {
  args: modalWindowPresets.threeText,
};

export const Imperative: Story = {
  args: modalWindowPresets.imperative,
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 32,
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 24,
        background: '#f5f5f5',
      }}
    >
      {(Object.keys(modalWindowPresets) as Array<keyof typeof modalWindowPresets>).map((key) => (
        <div key={key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 11, color: '#888' }}>{key}</span>
          <ModalWindow {...modalWindowPresets[key]} />
        </div>
      ))}
    </div>
  ),
};
