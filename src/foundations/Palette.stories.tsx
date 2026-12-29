import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const groups = [
  {
    title: 'General',
    swatches: [
      ['general-black', 'bg-general-black', 'rgb(16, 24, 32)'],
      ['general-white', 'bg-general-white', 'rgb(255, 255, 255)'],
      ['general-blue', 'bg-general-blue', 'rgb(34, 170, 224)'],
      ['general-blue-light', 'bg-general-blue-light', 'rgb(183, 234, 255)'],
      ['general-yellow', 'bg-general-yellow', 'rgb(252, 215, 87)'],
      ['general-yellow-light', 'bg-general-yellow-light', 'rgb(255, 242, 203)'],
      ['general-emerald', 'bg-general-emerald', 'rgb(0, 149, 122)'],
      ['general-emerald-light', 'bg-general-emerald-light', 'rgb(176, 249, 235)'],
      ['general-grey', 'bg-general-grey', 'rgb(136, 135, 135)'],
      ['general-grey-light', 'bg-general-grey-light', 'rgb(230, 230, 230)'],
      ['general-vermilion', 'bg-general-vermilion', 'rgb(220, 88, 42)'],
      ['general-black-25', 'bg-general-black-25', 'rgba(16, 24, 32, 0.25)'],
      ['general-white-25', 'bg-general-white-25', 'rgba(255, 255, 255, 0.25)'],
      ['general-black-50', 'bg-general-black-50', 'rgba(16, 24, 32, 0.5)'],
      ['general-white-50', 'bg-general-white-50', 'rgba(255, 255, 255, 0.5)'],
    ],
  },
  {
    title: 'Subjects',
    swatches: [
      ['subjects-base', 'bg-subjects-base', 'rgb(13, 223, 147)'],
      ['subjects-medium', 'bg-subjects-medium', 'rgb(134, 239, 201)'],
      ['subjects-light', 'bg-subjects-light', 'rgb(195, 247, 228)'],
    ],
  },
  {
    title: 'After',
    swatches: [
      ['after-base', 'bg-after-base', 'rgb(255, 181, 61)'],
      ['after-medium', 'bg-after-medium', 'rgb(255, 218, 158)'],
      ['after-light', 'bg-after-light', 'rgb(255, 236, 207)'],
    ],
  },
  {
    title: 'Departments',
    swatches: [
      ['departments-base', 'bg-departments-base', 'rgb(124, 152, 162)'],
      ['departments-medium', 'bg-departments-medium', 'rgb(189, 203, 208)'],
      ['departments-light', 'bg-departments-light', 'rgb(222, 229, 232)'],
    ],
  },
  {
    title: 'Rules',
    swatches: [
      ['rules-base', 'bg-rules-base', 'rgb(169, 97, 184)'],
      ['rules-medium', 'bg-rules-medium', 'rgb(212, 176, 219)'],
      ['rules-light', 'bg-rules-light', 'rgb(233, 215, 237)'],
    ],
  },
  {
    title: 'Ally',
    swatches: [
      ['ally-base', 'bg-ally-base', 'rgb(140, 120, 255)'],
      ['ally-medium', 'bg-ally-medium', 'rgb(198, 188, 255)'],
      ['ally-light', 'bg-ally-light', 'rgb(226, 221, 255)'],
    ],
  },
  {
    title: 'Opposite',
    swatches: [
      ['opposite-base', 'bg-opposite-base', 'rgb(245, 51, 93)'],
      ['opposite-medium', 'bg-opposite-medium', 'rgb(250, 153, 174)'],
      ['opposite-light', 'bg-opposite-light', 'rgb(252, 204, 215)'],
    ],
  },
  {
    title: 'Solution',
    swatches: [
      ['solution-base', 'bg-solution-base', 'rgb(138, 232, 87)'],
      ['solution-medium', 'bg-solution-medium', 'rgb(196, 243, 171)'],
      ['solution-light', 'bg-solution-light', 'rgb(226, 249, 213)'],
    ],
  },
  {
    title: 'Reasons',
    swatches: [
      ['reasons-base', 'bg-reasons-base', 'rgb(82, 177, 155)'],
      ['reasons-medium', 'bg-reasons-medium', 'rgb(168, 216, 205)'],
      ['reasons-light', 'bg-reasons-light', 'rgb(212, 235, 230)'],
    ],
  },
  {
    title: 'Stages',
    swatches: [
      ['stages-base', 'bg-stages-base', 'rgb(109, 225, 229)'],
      ['stages-medium', 'bg-stages-medium', 'rgb(182, 240, 242)'],
      ['stages-light', 'bg-stages-light', 'rgb(219, 248, 249)'],
    ],
  },
  {
    title: 'Costs',
    swatches: [
      ['costs-base', 'bg-costs-base', 'rgb(162, 143, 91)'],
      ['costs-medium', 'bg-costs-medium', 'rgb(208, 199, 173)'],
      ['costs-light', 'bg-costs-light', 'rgb(232, 227, 214)'],
    ],
  },
  {
    title: 'Result',
    swatches: [
      ['result-base', 'bg-result-base', 'rgb(255, 122, 74)'],
      ['result-selected', 'bg-result-selected', 'rgb(255, 188, 164)'],
    ],
  },
] as const;

function Palette() {
  return (
    <div className="flex flex-col gap-6 font-sans text-15 text-general-black">
      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-2">
          <h2 className="text-18 font-medium">{group.title}</h2>
          <div className="flex flex-wrap gap-3">
            {group.swatches.map(([name, className]) => (
              <div key={name} className="flex w-36 flex-col gap-1">
                <div className={`h-12 rounded-base border border-general-grey-light ${className}`} data-paint={name} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  component: Palette,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Краски темы: general, subjects, after, departments, rules, ally, opposite, solution, reasons, stages, costs, result. Имя класса совпадает с именем краски, например bg-general-black.',
      },
    },
  },
} satisfies Meta<typeof Palette>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  play: async ({ canvas }) => {
    const checked = ['general-black', 'subjects-base', 'solution-light', 'result-selected'] as const;
    for (const name of checked) {
      const swatch = groups.flatMap((group) => [...group.swatches]).find((item) => item[0] === name);
      const chip = canvas.getByText(name).previousElementSibling;
      await expect(chip).toHaveStyle({ backgroundColor: swatch?.[2] });
    }
  },
};
