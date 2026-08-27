import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  SolutionsTopper,
  type SolutionsTopperSolution,
} from '../components';

const demoSolutions: SolutionsTopperSolution[] = [
  { id: '1', label: 'Решение 1' },
  { id: '2', label: 'Решение 2' },
  { id: '3', label: 'Решение 3' },
];

const meta = {
  title: 'Navigation/SolutionsTopper',
  component: SolutionsTopper,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof SolutionsTopper>;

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
  render: function ControlledStory() {
    const [activeId, setActiveId] = useState('1');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 900 }}>
        <SolutionsTopper
          solutions={demoSolutions}
          activeSolutionId={activeId}
          onSolutionChange={(solution) => setActiveId(solution.id)}
          onInstructionClick={() => undefined}
          onOnlineClick={() => undefined}
          onTipsClick={() => undefined}
        />
        <p style={{ margin: 0, fontFamily: 'var(--font-card)', fontSize: 15 }}>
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

/** С выбранным решением блок решений уходит в самое начало. */
export const SolutionsFirst: Story = {
  args: {
    solutions: demoSolutions,
    showIconPanel: false,
    activeSolutionId: '2',
    solutionsFirst: true,
    onProblemClick: () => undefined,
  },
};
