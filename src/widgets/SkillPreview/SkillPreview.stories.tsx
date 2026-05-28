import type { Meta, StoryObj } from '@storybook/react-vite';

import { SkillPreview } from './SkillPreview';
import type { TCategory, TSkill } from '../../shared/lib/types';

const mockCategory: TCategory = {
  id: 'cat-1',
  name: 'art',
  label: 'Творчество и искусство',
  url: '/db/icons/palette.svg'
};

const skill: TSkill = {
  id: 'skill-1',
  name: 'Игра на барабанах',
  description:
    'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur ullam ipsa iste eum quas optio culpa possimus vel sint, magni minus. Pariatur asperiores tempora possimus deserunt facilis expedita cumque! Eius?',
  subCategory: {
    id: 'sub-1',
    name: 'Музыка и искусство',
    category: mockCategory
  },
  images: [
    '../../../public/db/images/management-1.jpg',
    '../../../public/db/images/management-2.jpg',
    '../../../public/db/images/management-3.jpg',
    '../../../public/db/images/management-4.jpg',
    '../../../public/db/images/management-5.jpg'
  ]
};

const meta: Meta<typeof SkillPreview> = {
  title: 'Widgets/SkillPreview',
  component: SkillPreview,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof SkillPreview>;

export const Default: Story = {
  render: () => (
    <SkillPreview skill={skill} onEdit={() => {}} onComplete={() => {}} />
  )
};
