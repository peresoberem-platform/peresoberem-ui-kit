import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

const styles = [
  { name: 'text-10', size: '10px', line: '12px', sample: 'Мелкий' },
  { name: 'text-12', size: '12px', line: '15px', sample: 'Подпись' },
  { name: 'text-15', size: '15px', line: '18px', sample: 'Текст' },
  { name: 'text-18', size: '18px', line: '20px', sample: 'Основной' },
  { name: 'text-24', size: '24px', line: '26px', sample: 'Заголовок' },
  { name: 'text-36', size: '36px', line: '40px', sample: 'Крупный' },
] as const;

const weights = [
  { name: 'font-light', value: '300', sample: 'Лёгкий' },
  { name: 'font-normal', value: '400', sample: 'Обычный' },
  { name: 'font-medium', value: '500', sample: 'Средний' },
  { name: 'font-large', value: '700', sample: 'Крупный вес' },
] as const;

function Typography() {
  return (
    <div className="flex flex-col gap-4 font-sans text-general-black">
      {styles.map((style) => (
        <p key={style.name} className={style.name}>
          {style.sample}
        </p>
      ))}
      {weights.map((weight) => (
        <p key={weight.name} className={`text-18 ${weight.name}`}>
          {weight.sample}
        </p>
      ))}
    </div>
  );
}

const meta = {
  component: Typography,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Шрифт sans. Стили text-10 (10/12), text-12 (12/15), text-15 (15/18), text-18 (18/20), text-24 (24/26), text-36 (36/40) ставят кегль и высоту строки. Вес отдельно: font-light 300, font-normal 400, font-medium 500, font-large 700.',
      },
    },
  },
} satisfies Meta<typeof Typography>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Overview: Story = {
  play: async ({ canvas }) => {
    for (const style of styles) {
      const line = canvas.getByText(style.sample);
      await expect(line).toHaveStyle({ fontSize: style.size, lineHeight: style.line });
      await expect(getComputedStyle(line).fontFamily.toLowerCase()).toContain('pf dindisplay pro');
    }

    for (const weight of weights) {
      const line = canvas.getByText(weight.sample);
      await expect(line).toHaveStyle({ fontSize: '18px', lineHeight: '20px', fontWeight: weight.value });
    }
  },
};
