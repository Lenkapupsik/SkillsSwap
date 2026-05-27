import type { Meta, StoryObj } from '@storybook/react-vite';

import 'react-image-gallery/styles/image-gallery.css';

import { ImageGallery } from './ImageGallery';

const images: string[] = [
  '/db/images/management-1.jpg',
  '/db/images/management-2.jpg',
  '/db/images/management-3.jpg',
  '/db/images/management-4.jpg',
  '/db/images/management-5.jpg'
];

const meta: Meta<typeof ImageGallery> = {
  title: 'Shared/ImageGallery',
  component: ImageGallery,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof ImageGallery>;

export const Default: Story = {
  args: {
    items: images
  }
};
