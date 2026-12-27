import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn } from 'storybook/test';

import { Button, Form, Field, Textarea, type FormProps } from '../../index';

function ProjectForm({ errors, onFormSubmit, ...props }: FormProps) {
  const [submissionErrors, setSubmissionErrors] = useState<FormProps['errors']>();

  return (
    <Form
      {...props}
      aria-label="Заявка проекта"
      className="flex w-full max-w-[520px] flex-col items-start gap-4"
      errors={submissionErrors ?? errors}
      onFormSubmit={(values, eventDetails) => {
        onFormSubmit?.(values, eventDetails);
        setSubmissionErrors(values.title === 'Занято' ? { title: 'Название уже занято' } : undefined);
      }}
    >
      <Field.Root name="title" className="w-full">
        <Field.Label>Название проекта</Field.Label>
        <Field required />
        <Field.Description>Укажите короткое название</Field.Description>
        <Field.Error match="valueMissing">Введите название</Field.Error>
        <Field.Error />
      </Field.Root>
      <Field.Root name="description" className="w-full">
        <Field.Label>Описание проекта</Field.Label>
        <Textarea required />
        <Field.Description>Опишите цель и ожидаемый результат</Field.Description>
        <Field.Error match="valueMissing">Введите описание</Field.Error>
        <Field.Error />
      </Field.Root>
      <Button type="submit">Отправить</Button>
    </Form>
  );
}

const meta = {
  component: Form,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      description: {
        component: 'Form из Base UI. Передайте children с именованными Field.Root, onSubmit для нативного события или onFormSubmit для объекта значений. errors связывает внешние сообщения с полями по name. validationMode задаёт момент проверки, actionsRef позволяет вызвать её вручную.',
      },
    },
  },
  args: { onFormSubmit: fn() },
  render: (args) => <ProjectForm {...args} />,
} satisfies Meta<typeof Form>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Submission: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const form = canvas.getByRole('form', { name: 'Заявка проекта' });
    await expect(form.tagName).toBe('FORM');
    const title = canvas.getByRole('textbox', { name: 'Название проекта' });
    const description = canvas.getByRole('textbox', { name: 'Описание проекта' });
    const submit = canvas.getByRole('button', { name: 'Отправить' });

    await userEvent.click(submit);
    await expect(title).toHaveFocus();
    await expect(title).toHaveAttribute('aria-invalid', 'true');
    await expect(args.onFormSubmit).not.toHaveBeenCalled();

    await userEvent.type(title, 'Новый проект');
    await userEvent.type(description, 'Цель{Enter}Результат');
    await userEvent.click(submit);
    await expect(args.onFormSubmit).toHaveBeenCalledWith(
      { title: 'Новый проект', description: 'Цель\nРезультат' },
      expect.anything(),
    );
  },
};

export const ExternalError: Story = {
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole('textbox', { name: 'Название проекта' });
    const description = canvas.getByRole('textbox', { name: 'Описание проекта' });

    await userEvent.type(title, 'Занято');
    await userEvent.type(description, 'Описание');
    await userEvent.click(canvas.getByRole('button', { name: 'Отправить' }));
    await expect(canvas.getByText('Название уже занято')).toBeVisible();
    await expect(title).toHaveAttribute('aria-invalid', 'true');
    await expect(title).toHaveAccessibleDescription('Укажите короткое название Название уже занято');
    await expect(description).not.toHaveAttribute('aria-invalid', 'true');
  },
};
