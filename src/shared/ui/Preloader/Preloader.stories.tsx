import type { Meta, StoryObj } from '@storybook/react-vite';

import { Preloader } from './Preloader';

const meta: Meta<typeof Preloader> = {
  title: 'UI/Preloader',
  component: Preloader,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof Preloader>;

export const Default: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        backgroundColor: 'red'
      }}
    >
      <Preloader />
    </div>
  )
};
