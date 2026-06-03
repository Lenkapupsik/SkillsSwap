// src/pages/UserCreation/UserCreation.stories.tsx

import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';

import store from '../../app/store';
import { routes } from '../../app/routes';

import { UserCreation } from './UserCreation';

const meta: Meta<typeof UserCreation> = {
  title: 'Pages/UserCreation',
  component: UserCreation,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <Provider store={store}>
        <MemoryRouter initialEntries={[routes.home]}>
          <Story />
        </MemoryRouter>
      </Provider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof UserCreation>;

export const Default: Story = {};