import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'shared/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Переиспользуемый компонент чекбокса.'
      }
    }
  },
  argTypes: {
    checked: {
      description: 'Состояние чекбокса',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      }
    },
    variant: {
      description: 'Вариант чекбокса: полное или частичное выделение',
      control: 'radio',
      options: ['full', 'partial'],
      table: {
        type: { summary: "'full' | 'partial'" },
        defaultValue: { summary: 'full' }
      }
    },
    label: {
      description: 'Подпись рядом с чекбоксом',
      control: 'text',
      table: {
        type: { summary: 'string' }
      }
    },
    id: {
      description: 'Уникальный идентификатор чекбокса',
      control: 'text',
      table: {
        type: { summary: 'string' }
      }
    },
    showArrow: {
      description: 'Показывает стрелку справа для раскрываемой категории',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' }
      }
    },
    onChange: {
      description: 'Обработчик изменения состояния',
      control: false,
      table: {
        type: { summary: '(event: SyntheticEvent) => void' }
      }
    }
  }
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    checked: false,
    variant: 'full',
    label: 'Навык',
    id: 'checkbox-default',
    showArrow: false
  }
};

export const Checked: Story = {
  args: {
    checked: true,
    variant: 'full',
    label: 'Навык',
    id: 'checkbox-checked',
    showArrow: false
  }
};

export const PartialUnchecked: Story = {
  args: {
    checked: false,
    variant: 'partial',
    label: 'Иностранные языки',
    id: 'checkbox-partial-unchecked',
    showArrow: false
  }
};

export const PartialChecked: Story = {
  args: {
    checked: true,
    variant: 'partial',
    label: 'Иностранные языки',
    id: 'checkbox-partial-checked',
    showArrow: true
  }
};