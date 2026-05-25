import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'shared/Tag',
  component: Tag
};

export default meta;

type Story = StoryObj<typeof Tag>;

export const Default: Story = {
  args: {
    category: {
      label: 'Английский язык',
      name: 'languages',
    }
  }
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        alignItems: 'flex-start'
      }}
    >
      <Tag
        category={{
          label: 'Английский язык',
          name: 'languages',
        }}
      />

      <Tag
        category={{
          label: 'Тайм менеджмент',
          name: 'business',
        }}
      />

      <Tag
        category={{
          label: 'Медитация',
          name: 'health',
        }}
      />

      <Tag
        category={{
          label: 'Бизнес-план',
          name: 'art',
        }}
      />

      <Tag
        category={{
          label: 'Игра на барабанах',
          name: 'education',
        }}
      />

      <Tag
        category={{
          label: 'Реставрация мебели',
          name: 'home',
        }}
      />

      <Tag
        category={{
          label: '+2',
          name: 'other',
        }}
      />
    </div>
  )
};
