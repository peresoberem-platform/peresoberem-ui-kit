import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fireEvent, fn } from 'storybook/test';

import { Button, Field, FileField, Form } from '@peresoberem-platform/ui-kit';

const meta = {
  component: FileField,
  tags: ['autodocs', 'beta'],
  parameters: {
    docs: {
      source: { type: 'dynamic' },
      description: {
        component: 'Выбор одного файла для отправки вместе с формой. name задаёт ключ в FormData, accept фильтрует диалог выбора. placeholder и buttonLabel меняют подписи. required и disabled управляют состоянием. onChange получает событие input, ref указывает на него. Используйте Field.Label для доступного имени.',
      },
    },
  },
  args: { name: 'photo', accept: 'image/*', onChange: fn() },
  render: (args) => <Field.Root>
    <Field.Label className="sr-only">Фотография</Field.Label>
    <FileField {...args} />
  </Field.Root>,
} satisfies Meta<typeof FileField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText('Фотография')).toBeDisabled();
  },
};

export const Submission: Story = {
  render: function SubmissionExample(args) {
    const [result, setResult] = useState('');
    return (
      <Form className="flex w-full flex-col items-start gap-2" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const photo = data.get('photo');
        if (photo instanceof File) setResult(`${data.get('title')} — ${photo.name}`);
      }}>
        <Field.Root className="w-full" name="title">
          <Field.Label>Название</Field.Label>
          <Field />
        </Field.Root>
        <Field.Root className="w-full" name="photo">
          <Field.Label>Фотография</Field.Label>
          <FileField {...args} required />
          <Field.Description>Выберите изображение</Field.Description>
          <Field.Error match="valueMissing">Добавьте файл</Field.Error>
        </Field.Root>
        <Button type="submit">Отправить</Button>
        <Button type="reset">Сбросить</Button>
        <output>{result}</output>
      </Form>
    );
  },
  play: async ({ canvas, args, userEvent }) => {
    const input = canvas.getByLabelText<HTMLInputElement>('Фотография');
    const submit = canvas.getByRole('button', { name: 'Отправить' });
    await userEvent.type(canvas.getByRole('textbox'), 'Мой проект');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await expect(input).toHaveAccessibleDescription('Выберите изображение');
    await userEvent.click(submit);
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription('Выберите изображение Добавьте файл');

    // Use the browser's FileList so FormData and form.reset() exercise native behavior.
    function choose(file: File) {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      input.files = transfer.files;
      fireEvent.change(input);
    }
    const first = new File(['1'], 'original.png', { type: 'image/png' });
    const replacement = new File(['2'], 'portrait.png', { type: 'image/png' });
    choose(first);
    await canvas.findByText(first.name);
    choose(replacement);
    await canvas.findByText(replacement.name);
    fireEvent(input, new Event('cancel', { bubbles: true }));
    await expect(input.files?.[0]).toBe(replacement);
    await expect(args.onChange).toHaveBeenCalledTimes(2);
    await expect(canvas.getByRole('status')).toBeEmptyDOMElement();
    await userEvent.click(submit);
    await expect(canvas.getByRole('status')).toHaveTextContent('Мой проект — portrait.png');
    await userEvent.click(canvas.getByRole('button', { name: 'Сбросить' }));
    await expect(await canvas.findByText('Your photo')).toBeVisible();
    await expect(input.files).toHaveLength(0);
    choose(replacement);
    await expect(await canvas.findByText(replacement.name)).toBeVisible();
  },
};

function layoutStory(width: number): Story {
  return {
    parameters: { viewport: { options: { frame: {
      name: `${width}px`, styles: { width: `${width}px`, height: '640px' }, type: 'desktop',
    } } } },
    globals: { viewport: { value: 'frame', isRotated: false } },
    play: async ({ canvas, userEvent }) => {
      const input = canvas.getByLabelText<HTMLInputElement>('Фотография');
      const filename = 'portrait-'.repeat(30) + '.png';
      await userEvent.upload(input, new File(['photo'], filename, { type: 'image/png' }));
      const name = canvas.getByText(filename).parentElement!.getBoundingClientRect();
      const button = canvas.getByText('Загрузить').getBoundingClientRect();
      const parent = input.parentElement!.parentElement!.getBoundingClientRect();
      await expect(window.innerWidth).toBe(width);
      await expect(name.left).toBe(parent.left);
      await expect(name.height).toBe(40);
      await expect(button.right).toBe(parent.right);
      if (width < 768) {
        await expect(name.right).toBe(parent.right);
        await expect(button.top - name.bottom).toBe(10);
        await expect(button.height).toBe(30);
      } else {
        await expect(button.left - name.right).toBe(10);
        await expect(button.height).toBe(40);
      }
    },
  };
}

export const Mobile = layoutStory(767);
export const Desktop = layoutStory(768);
