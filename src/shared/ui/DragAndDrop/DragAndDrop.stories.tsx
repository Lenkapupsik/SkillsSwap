import type { Meta, StoryObj } from '@storybook/react-vite';
import { DragAndDrop } from './DragAndDrop';

const meta: Meta<typeof DragAndDrop> = {
  title: 'UI/PhotoUploader',
  component: DragAndDrop,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    maxFiles: {
      control: { type: 'number', min: 1, max: 10 },
      defaultValue: 5
    },
    maxSizeMB: {
      control: { type: 'number', min: 1, max: 20 },
      defaultValue: 5
    }
  }
};

export default meta;
type Story = StoryObj<typeof DragAndDrop>;

export const Default: Story = {
  args: {
    mainText: 'Перетащите или выберите изображения навыка',
    subText: 'Выбрать изображения',
    maxFiles: 5,
    maxSizeMB: 5,
    onChange: (files: File[]) => {
      // Преобразуем File[] в данные, которые можно хранить в sessionStorage
      const fileNames = files.map(file => file.name);
      console.log('Сохранённые файлы:', fileNames);
      sessionStorage.setItem('uploadedFiles', JSON.stringify(fileNames));
      // Примечание: сами File-объекты нельзя напрямую сохранить в sessionStorage!
    }
  }
};