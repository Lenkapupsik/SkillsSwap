import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProfileMenu } from './ProfileMenu';
import { BrowserRouter } from 'react-router-dom';

const meta: Meta<typeof ProfileMenu> = {
  title: 'Widgets/ProfileMenu',
  component: ProfileMenu,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof ProfileMenu>;

export const Default: Story = {
  render: () => (
    <BrowserRouter>
      <ProfileMenu />
    </BrowserRouter>
  )
};
