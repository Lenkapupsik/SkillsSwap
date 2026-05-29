import type { Meta, StoryObj } from '@storybook/react-vite';
import { ErrorMessage } from './ErrorMessage';
import { BrowserRouter } from 'react-router-dom';

const meta: Meta<typeof ErrorMessage> = {
  title: 'Widgets/ErrorMessage',
  component: ErrorMessage,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered'
  }
};

export default meta;

type Story = StoryObj<typeof ErrorMessage>;

export const Default: Story = {
  render: () => (
    <BrowserRouter>
      <ErrorMessage code={404} onHome={() => {}} onReport={() => {}} />
    </BrowserRouter>
  )
};

export const ErrorServer: Story = {
  render: () => (
    <BrowserRouter>
      <ErrorMessage code={500} onHome={() => {}} onReport={() => {}} />
    </BrowserRouter>
  )
};
