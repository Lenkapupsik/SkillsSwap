import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tag } from './Tag';

const meta: Meta<typeof Tag> = {
  title: 'shared/Tag',
  component: Tag,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof Tag>;

export const Default: Story = {
  args: {
    category: {
      name: 'Английский',
      category: {
        id: '1',
        label: 'Иностранные языки',
        name: 'languages',
        url: '/db/icons/global.svg'
      }
    }
  }
};

export const AllVariants: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px'
      }}
    >
      <Tag
        category={{
          name: 'Английский',
          category: {
            id: '1',
            label: 'Иностранные языки',
            name: 'languages',
            url: '/db/icons/global.svg'
          }
        }}
      />

      <Tag
        category={{
          name: 'Тайм-менеджмент',
          category: {
            id: '2',
            label: 'Бизнес и карьера',
            name: 'business',
            url: '/db/icons/briefcase.svg'
          }
        }}
      />

      <Tag
        category={{
          name: 'Йога и медитация',
          category: {
            id: '3',
            label: 'Здоровье и лайфстайл',
            name: 'health',
            url: '/db/icons/lifestyle.svg'
          }
        }}
      />

      <Tag
        category={{
          name: 'Фотография',
          category: {
            id: '4',
            label: 'Творчество и искусство',
            name: 'art',
            url: '/db/icons/palette.svg'
          }
        }}
      />

      <Tag
        category={{
          name: 'Скорочтение',
          category: {
            id: '5',
            label: 'Образование и развитие',
            name: 'education',
            url: '/db/icons/book.svg'
          }
        }}
      />

      <Tag
        category={{
          name: 'Приготовление еды',
          category: {
            id: '6',
            label: 'Дом и уют',
            name: 'home',
            url: '/db/icons/home.svg'
          }
        }}
      />

      <Tag
        category={{
          name: '+2',
          category: {
            id: '7',
            label: 'Другое',
            name: 'other',
            url: ''
          }
        }}
      />
    </div>
  )
};
