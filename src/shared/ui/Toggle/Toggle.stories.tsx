import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'shared/Toggle',
  component: Toggle
};

export default meta;

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  render: () => {
    const [isToggled, setIsToggled] = useState(false);

    return (
      <Toggle
        isToggled={isToggled}
        onClick={() => setIsToggled((prev) => !prev)}
        label='Переключатель'
      />
    );
  }
};

export const Enabled: Story = {
  args: {
    isToggled: true,
    onClick: () => {},
    label: 'Включенный переключатель'
  }
};

export const Disabled: Story = {
  args: {
    isToggled: false,
    disabled: true,
    onClick: () => {},
    label: 'Отключенный переключатель'
  }
};

export const Icon: Story = {
  render: () => {
    const [isToggled, setIsToggled] = useState(false);

    return (
      <Toggle
        variant='icon'
        isToggled={isToggled}
        onClick={() => setIsToggled((prev) => !prev)}
        label='Избранное'
      />
    );
  }
};

export const Theme: Story = {
  render: (args) => {
    const [isToggled, setIsToggled] = useState(args.isToggled);

    return (
      <Toggle
        {...args}
        variant='theme'
        isToggled={isToggled}
        onClick={() => setIsToggled((prev) => !prev)}
        label={
          isToggled
            ? 'Переключить на светлую тему'
            : 'Переключить на тёмную тему'
        }
      />
    );
  }
};
