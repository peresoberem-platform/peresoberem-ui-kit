import type { Meta, StoryObj } from '@storybook/react-vite';

import { OnboardingModal, ONBOARDING_MODAL_VARIANTS } from '../index';

const onboardingModalPresets = {
  content: {
    variant: 'content' as const,
    title: 'Заголовок или первая строчка окна онбоардинга',
    description: 'Здесь должен быть текст онбординга в несколько строчек.',
    media: 'https://www.figma.com/api/mcp/asset/5c4e482d-2fea-44fa-b1ca-aa266368405b',
    onClose: () => undefined,
    onOk: () => undefined,
  },
  complete: {
    variant: 'complete' as const,
    message: 'Хотите выйти из режиме онбоардинга?',
    onNo: () => undefined,
    onYes: () => undefined,
  },
} as const;

const meta = {
  title: 'Modals/OnboardingModal',
  component: OnboardingModal,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ONBOARDING_MODAL_VARIANTS },
  },
} satisfies Meta<typeof OnboardingModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: onboardingModalPresets.content,
};

export const Content: Story = {
  args: onboardingModalPresets.content,
};

export const ContentWithoutMedia: Story = {
  args: {
    variant: 'content',
    title: 'Заголовок шага',
    description: 'Текст онбординга без изображения.',
    onClose: () => undefined,
    onOk: () => undefined,
  },
};

export const Complete: Story = {
  args: onboardingModalPresets.complete,
};

export const AllVariants: Story = {
  args: onboardingModalPresets.content,
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 48, alignItems: 'center', padding: 24 }}>
      <OnboardingModal {...onboardingModalPresets.content} />
      <OnboardingModal {...onboardingModalPresets.complete} />
    </div>
  ),
  parameters: { layout: 'fullscreen' },
};
