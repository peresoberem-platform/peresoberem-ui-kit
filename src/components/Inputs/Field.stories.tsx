import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { Badge, Field } from '@peresoberem-platform/ui-kit';

const meta = {
  component: Field,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component: 'Однострочное поле. Передайте placeholder, value или defaultValue, onValueChange, required и disabled. Field.Root группирует части и принимает name и правила валидации. Field.Label задаёт доступное имя, Field.Description добавляет пояснение, Field.Error выводит ошибку и принимает match.',
      },
    },
  },
  decorators: [(Story) => <div className="w-full max-w-[520px]"><Story /></div>],
  args: { placeholder: 'Title' },
  render: (args) => (
    <Field.Root name="title">
      <Field.Label className="sr-only">Название проекта</Field.Label>
      <Field {...args} />
    </Field.Root>
  ),
} satisfies Meta<typeof Field>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CompleteField: Story = {
  render: (args) => (
    <Field.Root name="title">
      <Field.Label>
        <Badge aria-hidden width="square" size="xs" radius="circle" weight="medium" className="text-18">1</Badge>
        Название проекта
      </Field.Label>
      <Field {...args} />
      <Field.Description>Текст о том, как выбирать название</Field.Description>
    </Field.Root>
  ),
  play: async ({ canvas, userEvent }) => {
    const control = canvas.getByRole('textbox', { name: 'Название проекта' });
    const marker = canvas.getByText('1');
    await expect(marker).toHaveStyle({ width: '20px', height: '20px', fontSize: '18px' });
    await expect(parseFloat(getComputedStyle(marker).borderTopLeftRadius)).toBeGreaterThanOrEqual(10);
    await expect(control.tagName).toBe('INPUT');
    await expect(control).toHaveAccessibleDescription('Текст о том, как выбирать название');
    await expect(control).toHaveStyle({ height: '40px', borderRadius: '10px' });
    await userEvent.click(canvas.getByText('Название проекта'));
    await expect(control).toHaveFocus();
    await userEvent.type(control, 'Новый проект');
    await expect(control).toHaveValue('Новый проект');
    await expect(control).toHaveStyle({ fontSize: '15px' });
    await userEvent.clear(control);
    await userEvent.tab();
  },
};

export const Base: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveStyle({ borderColor: 'rgb(230, 230, 230)' });
  },
};

export const Filled: Story = { args: { defaultValue: 'Text' } };

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled();
  },
};

export const ErrorState: Story = {
  name: 'Error',
  args: { required: true },
  render: (args) => (
    <Field.Root name="title" validationMode="onBlur">
      <Field.Label>Название проекта</Field.Label>
      <Field {...args} />
      <Field.Error match="valueMissing">Введите название проекта</Field.Error>
    </Field.Root>
  ),
  play: async ({ canvas, userEvent, step }) => {
    const control = canvas.getByRole('textbox');
    await step('Проверить обязательное поле', async () => {
      await userEvent.type(control, 'Проект');
      await userEvent.clear(control);
      await userEvent.tab();
      await expect(control).toHaveAttribute('aria-invalid', 'true');
      await expect(control).toHaveAccessibleDescription('Введите название проекта');
      await userEvent.tab({ shift: true });
      await expect(control).toHaveFocus();
      await waitFor(() => expect(control).toHaveStyle({
        borderColor: 'rgb(220, 88, 42)',
        outlineColor: 'rgb(220, 88, 42)',
        outlineStyle: 'solid',
      }));
    });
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
