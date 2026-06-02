import type { Meta, StoryObj } from '@storybook/react-vite';

import { RegistrationProgress } from './RegistrationProgress';

const meta: Meta<typeof RegistrationProgress> = {
  title: 'Widgets/RegistrationProgress',
  component: RegistrationProgress,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof RegistrationProgress>;

export const Default: Story = {
  render: () => <RegistrationProgress totalSteps={3} currentStep={2} />
};

export const Step0: Story = {
  render: () => <RegistrationProgress totalSteps={3} currentStep={0} />
};

export const StepAll: Story = {
  render: () => <RegistrationProgress totalSteps={3} currentStep={3} />
};