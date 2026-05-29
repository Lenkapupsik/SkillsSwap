import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProgressBar } from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
  title: 'UI/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  render: () => <ProgressBar totalSteps={3} currentStep={2} />
};

export const Step0: Story = {
  render: () => <ProgressBar totalSteps={3} currentStep={0} />
};

export const StepAll: Story = {
  render: () => <ProgressBar totalSteps={3} currentStep={3} />
};
