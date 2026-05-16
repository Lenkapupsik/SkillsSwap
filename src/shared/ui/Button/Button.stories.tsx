import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';

import { Button } from './Button';

const HeartIcon = () => (
  <svg
    width='20'
    height='18'
    viewBox='0 0 20 18'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M10 17.9535C9.71163 17.9535 9.43256 17.9163 9.2 17.8326C5.64651 16.614 0 12.2884 0 5.89767C0 2.64186 2.63256 0 5.86977 0C7.44186 0 8.91163 0.613954 10 1.71163C11.0884 0.613954 12.5581 0 14.1302 0C17.3674 0 20 2.65116 20 5.89767C20 12.2977 14.3535 16.614 10.8 17.8326C10.5674 17.9163 10.2884 17.9535 10 17.9535ZM5.86977 1.39535C3.40465 1.39535 1.39535 3.41395 1.39535 5.89767C1.39535 12.2512 7.50698 15.786 9.65581 16.5209C9.82326 16.5767 10.186 16.5767 10.3535 16.5209C12.493 15.786 18.614 12.2605 18.614 5.89767C18.614 3.41395 16.6047 1.39535 14.1395 1.39535C12.7256 1.39535 11.414 2.05581 10.5674 3.2C10.307 3.55349 9.71163 3.55349 9.45116 3.2C8.58605 2.04651 7.28372 1.39535 5.86977 1.39535Z'
      fill='currentColor'
    />
  </svg>
);

const ArrowIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M8.68983 20C8.51449 20 8.33915 19.9354 8.20072 19.797C7.93309 19.5293 7.93309 19.0864 8.20072 18.8187L14.2177 12.8017C14.6607 12.3588 14.6607 11.6389 14.2177 11.196L8.20072 5.17895C7.93309 4.91132 7.93309 4.46835 8.20072 4.20072C8.46835 3.93309 8.91132 3.93309 9.17895 4.20072L15.196 10.2177C15.6666 10.6884 15.9342 11.3252 15.9342 11.9988C15.9342 12.6725 15.6758 13.3093 15.196 13.78L9.17895 19.797C9.04052 19.9262 8.86518 20 8.68983 20Z'
      fill='currentColor'
    />
  </svg>
);

const meta: Meta<typeof Button> = {
  title: 'shared/Button',
  component: Button,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    )
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Переиспользуемый компонент кнопки. Если передан prop to, компонент рендерится как Link из react-router-dom. Если prop to не передан, компонент рендерится как обычная button.'
      }
    }
  },
  argTypes: {
    children: {
      description: 'Содержимое кнопки',
      control: 'text',
      table: {
        type: {
          summary: 'ReactNode'
        }
      }
    },
    variant: {
      description: 'Визуальный вариант кнопки',
      control: 'radio',
      options: ['primary', 'secondary', 'tertiary', 'ghost', 'link'],
      table: {
        type: {
          summary: "'primary' | 'secondary' | 'tertiary' | 'ghost' | 'link'"
        },
        defaultValue: {
          summary: 'primary'
        }
      }
    },
    to: {
      description:
        'Маршрут для навигации через react-router-dom. Если указан, Button рендерится как Link.',
      control: 'text',
      table: {
        type: {
          summary: 'string'
        }
      }
    },
    type: {
      description:
        'HTML-тип кнопки. Используется только когда Button рендерится как button.',
      control: 'radio',
      options: ['button', 'submit', 'reset'],
      table: {
        type: {
          summary: "'button' | 'submit' | 'reset'"
        },
        defaultValue: {
          summary: 'button'
        }
      }
    },
    disabled: {
      description: 'Отключает кнопку',
      control: 'boolean',
      table: {
        type: {
          summary: 'boolean'
        },
        defaultValue: {
          summary: 'false'
        }
      }
    },
    onClick: {
      description: 'Обработчик клика',
      control: false,
      table: {
        type: {
          summary: 'MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>'
        }
      }
    },
    className: {
      description: 'Дополнительный CSS-класс',
      control: false,
      table: {
        type: {
          summary: 'string'
        }
      }
    },
    'aria-label': {
      description:
        'Доступное название для кнопок без текстового содержимого, например иконок.',
      control: 'text',
      table: {
        type: {
          summary: 'string'
        }
      }
    }
  }
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    children: 'Зарегистрироваться',
    variant: 'primary',
    type: 'button',
    disabled: false
  }
};

export const Secondary: Story = {
  args: {
    children: 'Войти',
    variant: 'secondary',
    type: 'button',
    disabled: false
  }
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    type: 'button',
    disabled: false
  },
  render: (args) => (
    <Button {...args}>
      Смотреть все
      <ArrowIcon />
    </Button>
  )
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    type: 'button',
    disabled: false,
    'aria-label': 'Добавить в избранное'
  },
  render: (args) => (
    <Button {...args}>
      <HeartIcon />
    </Button>
  )
};

export const TextLink: Story = {
  args: {
    children: 'Все города',
    variant: 'link',
    type: 'button',
    disabled: false
  }
};
