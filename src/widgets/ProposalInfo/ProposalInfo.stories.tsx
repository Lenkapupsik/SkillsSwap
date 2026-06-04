import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Notification, UserCircle, Done } from '../../shared/assets/icons';
import { Button } from '../../shared/ui/Button/Button';
import { Modal } from '../../shared/ui/Modal/Modal';

import { ProposalInfo } from './ProposalInfo';

const meta: Meta<typeof ProposalInfo> = {
  title: 'Widgets/ProposalInfo',
  component: ProposalInfo,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof ProposalInfo>;

function ModalWrapper(props: React.ComponentProps<typeof ProposalInfo>) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      closeOnOverlay={false}
      closeOnEsc={false}
      bordered={false}
    >
      <ProposalInfo {...props} />
    </Modal>
  );
}

export const LoginRequired: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    icon: <UserCircle />,
    label: 'Пожалуйста, войдите в аккаунт',
    message:
      'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
    children: (
      <>
        <Button
          type='button'
          variant='secondary'
          onClick={() => console.log('cancel')}
        >
          Отмена
        </Button>

        <Button
          type='button'
          onClick={() => console.log('login')}
        >
          Войти
        </Button>
      </>
    ),
  },
};

export const ExchangeCreated: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    icon: <Notification />,
    label: 'Вы предложили обмен',
    message:
      'Теперь дождитесь подтверждения. Вам придёт уведомление',
    children: (
      <Button
        type='button'
        onClick={() => console.log('done')}
      >
        Готово
      </Button>
    ),
  },
};

export const ProposalCreated: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    icon: <Done />,
    label: 'Ваше предложение создано',
    message: 'Теперь вы можете предложить обмен',
    children: (
      <Button
        type='button'
        onClick={() => console.log('done')}
      >
        Готово
      </Button>
    ),
  },
};
