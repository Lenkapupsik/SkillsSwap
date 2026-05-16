import type { Meta, StoryObj } from '@storybook/react-vite';

import { RadioButton } from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'shared/RadioButton',
  component: RadioButton
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <RadioButton
        id='all'
        name='skill-type'
        value='all'
        label='Всё'
        isSelected
        onChange={() => {}}
      />
      <RadioButton
        id='want-to-learn'
        name='skill-type'
        value='learn'
        label='Хочу научиться'
        isSelected={false}
        onChange={() => {}}
      />
      <RadioButton
        id='can-teach'
        name='skill-type'
        value='teach'
        label='Могу научить'
        isSelected={false}
        onChange={() => {}}
      />
    </div>
  )
};