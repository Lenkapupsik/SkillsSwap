import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { Error } from './Error';

const meta: Meta<typeof Error> = {
  title: 'pages/Error',
  component: Error,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    )
  ]
};
export default meta;

type Story = StoryObj<typeof Error>;

export const Default: Story = {
  render: () => <Error errorCode={404} />
};
