import type { Meta, StoryObj } from '@storybook/react-vite';
import { BrowserRouter } from 'react-router-dom';
import { FooterInterface } from './FooterInterface';
import { routes } from '../../app/routes';

const meta = {
  title: 'Widgets/FooterInterface',
  component: FooterInterface,
  parameters: {
    layout: 'fullscreen'
  },
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    )
  ]
} satisfies Meta<typeof FooterInterface>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    footerLinks: [
      { label: 'О проекте', to: routes.about },
      { label: 'Все навыки', to: routes.allSkills },
      { label: 'Контакты', disabled: true },
      { label: 'Блог', disabled: true },
      { label: 'Политика конфиденциальности', disabled: true },
      { label: 'Пользовательское соглашение', disabled: true }
    ]
  }
};
