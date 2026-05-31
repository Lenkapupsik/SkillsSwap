import type { Meta, StoryObj } from '@storybook/react-vite';

import { SignInForm } from './SignInForm';

const meta: Meta<typeof SignInForm> = {
  title: 'Widgets/SignInForm',
  component: SignInForm,
  parameters: {
    layout: 'centered'
  }
};

export default meta;

type Story = StoryObj<typeof SignInForm>;

export const Default: Story = {
  render: () => <SignInForm />
};
