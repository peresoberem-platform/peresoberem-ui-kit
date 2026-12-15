import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';

import { SolutionsSwitch, type SolutionsSwitchSolution } from '../index';

const demoSolutions: SolutionsSwitchSolution[] = [
  { id: '1', label: 'Решение 1' },
  { id: '2', label: 'Решение 2' },
  { id: '3', label: 'Решение 3' },
];

const meta = {
  title: 'Navigation/SolutionsSwitch',
  component: SolutionsSwitch,
  parameters: { layout: 'padded' },
  tags: ['autodocs', 'deprecated'],
} satisfies Meta<typeof SolutionsSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    solutions: demoSolutions,
    defaultActiveSolutionId: '1',
    onInstructionClick: () => undefined,
    onOnlineClick: () => undefined,
    onTipsClick: () => undefined,
  },
};

export const Default: Story = {
  args: Playground.args,
};

export const Controlled: Story = {
  args: {
    solutions: demoSolutions,
  },
  render: function ControlledStory() {
    const [activeId, setActiveId] = useState('1');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 900 }}>
        <SolutionsSwitch
          solutions={demoSolutions}
          activeSolutionId={activeId}
          onSolutionChange={(solution) => setActiveId(solution.id)}
          onInstructionClick={() => undefined}
          onOnlineClick={() => undefined}
          onTipsClick={() => undefined}
        />
        <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 15 }}>
          Активное решение: <strong>{activeId}</strong>
        </p>
      </div>
    );
  },
};

export const WithoutIcons: Story = {
  args: {
    solutions: demoSolutions,
    showIconPanel: false,
    defaultActiveSolutionId: '2',
  },
};

export const Swap: Story = {
  args: { solutions: demoSolutions, showIconPanel: false },
  render: function SwapStory(args) {
    const [activeId, setActiveId] = useState('');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 900 }}>
        <SolutionsSwitch
          {...args}
          activeSolutionId={activeId}
          solutionsFirst={activeId !== ''}
          onSolutionChange={(solution) => setActiveId(solution.id)}
          onProblemClick={() => setActiveId('')}
        />
        <p style={{ margin: 0, fontFamily: 'var(--font-sans)', fontSize: 15 }}>
          {activeId === '' ? 'Открыта проблема' : `Открыто решение: ${activeId}`}
        </p>
      </div>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const problemTab = canvas.getByRole('button', { name: 'Проблема' });
    const tabs = problemTab.parentElement as HTMLElement;

    await step('изначально «Проблема» стоит первой', async () => {
      await expect(tabs.firstElementChild).toBe(problemTab);
    });

    await userEvent.click(canvas.getByRole('button', { name: demoSolutions[1].label }));

    await step('порядок сменился', async () => {
      await expect(tabs.firstElementChild).not.toBe(problemTab);
    });

    await step('узлы переставлены, а не пересозданы', async () => {
      await expect(canvas.getByRole('button', { name: 'Проблема' })).toBe(problemTab);
    });

    await step('анимация запущена', async () => {
      await expect(problemTab.style.transition).toContain('transform');

      await expect(problemTab.style.zIndex).toBe('0');
    });
  },
};

export const SolutionsFirst: Story = {
  args: {
    solutions: demoSolutions,
    showIconPanel: false,
    activeSolutionId: '2',
    solutionsFirst: true,
    onProblemClick: () => undefined,
  },
};
