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
    label: 'Иностранные языки',
    categoryName: 'languages'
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
      <Tag label='Иностранные языки' categoryName='languages' />
      <Tag label='Тайм-менеджмент' categoryName='business' />
      <Tag label='Йога и медитация' categoryName='health' />
      <Tag label='Фотография' categoryName='art' />
      <Tag label='Скорочтение' categoryName='education' />
      <Tag label='Приготовление еды' categoryName='home' />
      <Tag label='+2' categoryName='' />
    </div>
  )
};
