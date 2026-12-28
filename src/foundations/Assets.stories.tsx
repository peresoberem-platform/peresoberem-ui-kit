import type { Meta, StoryObj } from '@storybook/react-vite';

const assets = import.meta.glob<string>('../assets/*.{svg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const meta = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: {
        code: 'import logoUrl from "@peresoberem-platform/ui-kit/assets/logo-wordmark.svg";\n\n<img src={logoUrl} alt="Пересоберём" style={{ width: 140, height: "auto" }} />',
      },
      description: {
        component:
          'Импортируйте файл как URL и передайте его в src элемента img. Задайте ширину и оставьте высоту auto для сохранения пропорций. В alt укажите смысл изображения, а для декоративного изображения используйте alt="".',
      },
    },
  },
} satisfies Meta;

export default meta;

export const Gallery: StoryObj<typeof meta> = {
  render: () => (
    <div className="grid gap-5">
      {Object.entries(assets).map(([path, url]) => {
        const filename = path.slice(path.lastIndexOf('/') + 1);
        const background = filename === 'logo-wordmark.svg' ? 'bg-general-emerald' : 'bg-white';
        const source = `import imageUrl from '@peresoberem-platform/ui-kit/assets/${filename}';`;
        return (
          <figure key={filename} className="m-0">
            <figcaption>{filename}</figcaption>
            <div className={`flex h-24 items-center justify-center rounded-base ${background}`}>
              <img src={url} alt="" className="max-h-full max-w-full object-contain" />
            </div>
            <pre className="overflow-x-auto">
              <code>{source}</code>
            </pre>
          </figure>
        );
      })}
    </div>
  ),
};
