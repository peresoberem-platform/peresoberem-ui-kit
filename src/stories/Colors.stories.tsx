import type { Meta, StoryObj } from '@storybook/react-vite';

import styles from './Colors.module.css';

type ColorItem = {
  /** Подпись в UI */
  label: string;
  /** CSS-переменная */
  token: string;
  /** Значение для отображения (hex / rgba) */
  code: string;
  /** Светлый свотч на белом фоне — для тёмных цветов обводка */
  onDark?: boolean;
};

type ColorGroup = {
  title: string;
  hint?: string;
  colors: ColorItem[];
};

const SCALE_SUFFIX: Record<string, string> = {
  base: 'Base',
  medium: 'Medium',
  light: 'Light',
  selected: 'Selected',
};

/** Группы из `src/index.css` */
const COLOR_GROUPS: ColorGroup[] = [
  {
    title: 'Общие',
    colors: [
      { label: 'Background / Main', token: '--color-bg-main', code: '#101820', onDark: true },
      { label: 'White', token: '--color-white-base', code: '#FFFFFF' },
      { label: 'Blue', token: '--color-blue-base', code: '#22AAE0' },
      { label: 'Gray', token: '--color-gray-base', code: '#888787' },
      { label: 'Element default', token: '--color-element-default', code: '#E6E6E6' },
      { label: 'Accent purple', token: '--color-accent-purple', code: '#AA62C3' },
      { label: 'Black 25%', token: '--color-general-black-25', code: 'rgba(16, 24, 32, 0.25)' },
      { label: 'White 25%', token: '--color-general-white-25', code: 'rgba(255, 255, 255, 0.25)' },
    ],
  },
  {
    title: 'Problem',
    colors: [
      { label: 'Main', token: '--color-problem-main', code: '#FCD757' },
      { label: 'Base (alias)', token: '--color-problem-base', code: 'var(--color-problem-main)' },
      { label: 'Element', token: '--color-problem-element', code: '#FFF2CB' },
    ],
  },
  {
    title: 'Expert',
    colors: [
      { label: 'Element', token: '--color-expert-element', code: '#00957A', onDark: true },
      { label: 'Background', token: '--color-expert-bg', code: '#B0F9EB' },
    ],
  },
  {
    title: 'Solution (элементы UI)',
    hint: 'Фон кнопок и акцентов решения',
    colors: [{ label: 'Background', token: '--color-solution-bg', code: '#B7EAFF' }],
  },
  {
    title: 'Warning',
    colors: [{ label: 'Main', token: '--color-warning-main', code: '#DC582A' }],
  },
  {
    title: 'Subjects',
    colors: scaleColors('subjects', '#0DDF93', '#86EFC9', '#C3F7E4'),
  },
  {
    title: 'After',
    colors: scaleColors('after', '#FFB53D', '#FFDA9E', '#FFECCF'),
  },
  {
    title: 'Departments',
    colors: scaleColors('departments', '#7C98A2', '#BDCBD0', '#DEE5E8'),
  },
  {
    title: 'Rules',
    colors: scaleColors('rules', '#A961B8', '#D4B0DB', '#E9D7ED'),
  },
  {
    title: 'Ally',
    colors: scaleColors('ally', '#8C78FF', '#C6BCFF', '#E2DDFF'),
  },
  {
    title: 'Opposite',
    colors: scaleColors('opposite', '#F5335D', '#FA99AE', '#FCCCD7'),
  },
  {
    title: 'Solution',
    hint: 'Категория карточек',
    colors: scaleColors('solution', '#8AE857', '#C4F3AB', '#E2F9D5'),
  },
  {
    title: 'Reasons',
    colors: scaleColors('reasons', '#52B19B', '#A8D8CD', '#D4EBE6'),
  },
  {
    title: 'Stages',
    colors: scaleColors('stages', '#6DE1E5', '#B6F0F2', '#DBF8F9'),
  },
  {
    title: 'Costs',
    colors: scaleColors('costs', '#A28F5B', '#D0C7AD', '#E8E3D6'),
  },
  {
    title: 'Result',
    colors: [
      { label: 'Base', token: '--color-result-base', code: '#FF7A4A' },
      { label: 'Selected', token: '--color-result-selected', code: '#FFBCA4' },
    ],
  },
];

function scaleColors(prefix: string, base: string, medium: string, light: string): ColorItem[] {
  return (['base', 'medium', 'light'] as const).map((tone) => ({
    label: SCALE_SUFFIX[tone],
    token: `--color-${prefix}-${tone}`,
    code: { base, medium, light }[tone],
  }));
}

function ColorSwatch({ label, token, code, onDark }: ColorItem) {
  return (
    <div className={styles.swatch}>
      <div
        className={[styles.sample, onDark && styles.sampleOnDark].filter(Boolean).join(' ')}
        style={{ backgroundColor: `var(${token})` }}
        aria-hidden
      />
      <p className={styles.label}>{label}</p>
      <p className={styles.token}>{token}</p>
      <p className={styles.code}>{code}</p>
    </div>
  );
}

function ColorPalette() {
  return (
    <div className={styles.page}>
      {COLOR_GROUPS.map((group) => (
        <section key={group.title} className={styles.group}>
          <h2 className={styles.groupTitle}>{group.title}</h2>
          {group.hint != null && <p className={styles.groupHint}>{group.hint}</p>}
          <div className={styles.grid}>
            {group.colors.map((color) => (
              <ColorSwatch key={color.token} {...color} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: 'Colors/Palette',
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const All: Story = {
  render: () => <ColorPalette />,
};
