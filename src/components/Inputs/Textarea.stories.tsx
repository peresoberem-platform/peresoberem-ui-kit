import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';

import { Field, Textarea } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Textarea,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component: 'Многострочное поле. rows задаёт начальную высоту, по умолчанию 3 строки. Передайте placeholder, value или defaultValue, onValueChange, required и disabled. Для подписи, пояснения и ошибки используйте Field.Root, Field.Label, Field.Description и Field.Error.',
      },
    },
  },
  decorators: [(Story) => <div className="w-full max-w-[520px]"><Story /></div>],
  args: { placeholder: 'Описание' },
  render: (args) => (
    <Field.Root name="description">
      <Field.Label>Описание проекта</Field.Label>
      <Textarea {...args} />
    </Field.Root>
  ),
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: { onChange: fn(), onValueChange: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const control = canvas.getByRole('textbox', { name: 'Описание проекта' });
    await expect(control.tagName).toBe('TEXTAREA');
    await expect(control).toHaveAttribute('rows', '3');
    await userEvent.click(canvas.getByText('Описание проекта'));
    await expect(control).toHaveFocus();
    await userEvent.type(control, 'Цель{Enter}Результат');
    await expect(control).toHaveValue('Цель\nРезультат');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('Цель\nРезультат', expect.anything());
    await expect(args.onChange).toHaveBeenCalled();
  },
};

export const CustomRows: Story = {
  args: { rows: 5 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAttribute('rows', '5');
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Описание опубликованного проекта' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled();
  },
};

export const KeyboardFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('textbox');
    await userEvent.tab();
    await expect(control).toHaveFocus();
    await waitFor(() => expect(control).toHaveStyle({
      borderColor: 'rgb(252, 215, 87)',
      outlineColor: 'rgb(252, 215, 87)',
      outlineStyle: 'solid',
    }));
  },
};

export const ErrorState: Story = {
  name: 'Error',
  render: (args) => (
    <Field.Root invalid>
      <Field.Label>Описание проекта</Field.Label>
      <Textarea {...args} />
      <Field.Error>Уточните описание</Field.Error>
    </Field.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const control = canvas.getByRole('textbox');
    await expect(control).toHaveFocus();
    await waitFor(() => expect(control).toHaveStyle({
      borderColor: 'rgb(220, 88, 42)',
      outlineColor: 'rgb(220, 88, 42)',
      outlineStyle: 'solid',
    }));
  },
};
