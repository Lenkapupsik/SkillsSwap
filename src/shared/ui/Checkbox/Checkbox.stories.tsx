import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'shared/Checkbox',
  component: Checkbox
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {};