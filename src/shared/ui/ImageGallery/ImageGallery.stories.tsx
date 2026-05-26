import type { Meta, StoryObj } from '@storybook/react';

import 'react-image-gallery/styles/image-gallery.css';

import {
  ImageGallery,
  type GalleryItem,
} from './ImageGallery';

const images: GalleryItem[] = [
  {
    original: '/db/images/management-1.jpg',
    thumbnail: '/db/images/management-1.jpg',
    originalAlt: 'Изображение 1',
  },
  {
    original: '/db/images/management-2.jpg',
    thumbnail: '/db/images/management-2.jpg',
    originalAlt: 'Изображение 2',
  },
  {
    original: '/db/images/management-3.jpg',
    thumbnail: '/db/images/management-3.jpg',
    originalAlt: 'Изображение 3',
  },
  {
    original: '/db/images/management-4.jpg',
    thumbnail: '/db/images/management-4.jpg',
    originalAlt: 'Изображение 4',
  },
  {
    original: '/db/images/management-5.jpg',
    thumbnail: '/db/images/management-5.jpg',
    originalAlt: 'Изображение 5',
  },
];

const meta: Meta<typeof ImageGallery> = {
  title: 'Shared/ImageGallery',
  component: ImageGallery,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ImageGallery>;

export const Default: Story = {
  args: {
    items: images,
  },
};