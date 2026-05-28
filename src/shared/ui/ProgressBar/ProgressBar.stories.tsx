import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProgressBar } from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
  title: 'Shared/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = {
  render: () => <ProgressBar total={3} done={2} />
};

export const Step0: Story = {
  render: () => <ProgressBar total={3} done={0} />
};

export const StepAll: Story = {
  render: () => <ProgressBar total={3} done={3} />
};
