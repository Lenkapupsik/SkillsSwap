import type {
  Meta,
  StoryObj
} from '@storybook/react';

import {
  GoogleOAuthProvider
} from '@react-oauth/google';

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
  render: () => (
    <GoogleOAuthProvider clientId='GOOGLE_CLIENT_ID'>
      <SignInForm />
    </GoogleOAuthProvider>
  )
};