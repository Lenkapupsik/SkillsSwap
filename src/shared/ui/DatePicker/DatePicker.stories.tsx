import type { Meta, StoryObj } from '@storybook/react-vite';

import DatePickerWithSVG from './DatePicker';
import { useState } from 'react';

const meta: Meta<typeof DatePickerWithSVG> = {
  title: 'shared/DatePicker',
  component: DatePickerWithSVG
};

export default meta;

type Story = StoryObj<typeof DatePickerWithSVG>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null);
    
    return (
      <>
        <DatePickerWithSVG
          label='Дата рождения'
          selected={date}
          onChange={setDate}
          errorMessage={'Дата рождения не введена'}
        />
        <br />
        <p>Дата рождения: {date ? date.toLocaleDateString() : 'Не выбрана'}</p>
      </>
    );
  }
};
