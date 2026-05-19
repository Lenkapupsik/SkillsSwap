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
    label: 'Английский язык',
    variant: 'languages'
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
      <Tag label='Английский язык' variant='languages' />
      <Tag label='Тайм менеджмент' variant='business' />
      <Tag label='Медитация' variant='health' />
      <Tag label='Бизнес-план' variant='art' />
      <Tag label='Игра на барабанах' variant='education' />
      <Tag label='Реставрация мебели' variant='home' />
      <Tag label='+2' variant='other' />
    </div>
  )
};