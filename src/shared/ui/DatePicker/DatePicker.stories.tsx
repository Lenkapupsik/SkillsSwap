import type { Meta, StoryObj } from '@storybook/react-vite';

import DatePickerWithSVG from './DatePicker';

const meta: Meta<typeof DatePickerWithSVG> = {
  title: 'shared/DatePicker',
  component: DatePickerWithSVG
};

export default meta;

type Story = StoryObj<typeof DatePickerWithSVG>;

export const Default: Story = {};
