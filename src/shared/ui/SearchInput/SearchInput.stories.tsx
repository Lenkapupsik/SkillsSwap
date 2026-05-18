import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentProps } from 'react';
import { SearchInput } from './SearchInput';

const meta: Meta<typeof SearchInput> = {
  title: 'shared/ui/SearchInput',
  component: SearchInput,
  tags: ['!autodocs'],
  argTypes: {
    value: {
      control: false,
      table: { disable: true }
    },
    onChange: {
      control: false,
      table: { disable: true }
    },
    onClear: {
      control: false,
      table: { disable: true }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

type ControlledSearchInputProps = ComponentProps<typeof SearchInput> & {
  initialValue?: string;
};

function ControlledSearchInput({
  initialValue = '',
  ...args
}: ControlledSearchInputProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <div style={{ width: 400 }}>
      <SearchInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onClear={() => setValue('')}
      />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <ControlledSearchInput {...args} />,
  args: {
    label: 'Поиск',
    placeholder: 'Искать навык',
    status: 'default'
  }
};

export const WithValue: Story = {
  render: (args) => <ControlledSearchInput {...args} initialValue='React' />,
  args: {
    label: 'Поиск',
    placeholder: 'Искать навык',
    status: 'default'
  }
};

export const Error: Story = {
  render: (args) => <ControlledSearchInput {...args} initialValue='Re' />,
  args: {
    label: 'Поиск',
    placeholder: 'Искать навык',
    status: 'error',
    message: 'Слишком короткий запрос'
  }
};
