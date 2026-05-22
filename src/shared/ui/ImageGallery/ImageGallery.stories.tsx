import type { Meta, StoryObj } from '@storybook/react';
import type { GalleryItem } from './ImageGallery';
import { ImageGallery } from './ImageGallery';

// Эти пути должны соответствовать реально существующим файлам в public/db/images/
const demoImages: GalleryItem[] = [
  { original: '/db/images/management-1.jpg', thumbnail: '/db/images/management-1.jpg', originalAlt: 'Методы работы с командой' },
  { original: '/db/images/management-2.jpg', thumbnail: '/db/images/management-2.jpg', originalAlt: 'Методы работы с командой' },
  { original: '/db/images/management-3.jpg', thumbnail: '/db/images/management-3.jpg', originalAlt: 'Методы работы с командой' },
  { original: '/db/images/management-4.jpg', thumbnail: '/db/images/management-4.jpg', originalAlt: 'Методы работы с командой' },
  { original: '/db/images/management-5.jpg', thumbnail: '/db/images/management-5.jpg', originalAlt: 'Методы работы с командой' },
  // ... любые другие
];

const meta: Meta<typeof ImageGallery> = {
  title: 'Shared/ImageGallery',
  component: ImageGallery,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ImageGallery>;

export const Default: Story = {
  args: { items: demoImages },
};