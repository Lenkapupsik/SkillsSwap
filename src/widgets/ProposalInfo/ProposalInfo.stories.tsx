import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Notification, UserCircle, Done } from '../../shared/assets/icons';
import { Modal } from '../../shared/ui/Modal/Modal';

import { ProposalInfo } from './ProposalInfo';
import { Button } from '../../shared/ui/Button/Button';

const meta: Meta<typeof ProposalInfo> = {
  title: 'Widgets/ProposalInfo',
  component: ProposalInfo,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof ProposalInfo>;

const renderModal = (args: React.ComponentProps<typeof ProposalInfo>) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      closeOnOverlay={false}
      closeOnEsc={false}
      bordered={false}
    >
      <ProposalInfo {...args}>
        <Button type='button' variant={'secondary'} onClick={() => {}} style={{width: '100%'}}>
          Отмена
        </Button>
        <Button type='button' onClick={() => {}} style={{width: '100%'}}>
          Войти
        </Button>
      </ProposalInfo>
    </Modal>
  );
};

export const Default1: Story = {
  render: renderModal,
  args: {
    icon: <UserCircle />,
    label: 'Ваше предложение создано',
    message: 'Теперь вы можете предложить обмен'
  }
};

export const Default2: Story = {
  render: renderModal,
  args: {
    icon: <Notification />,
    label: 'Вы предложили обмен',
    message: 'Теперь дождитесь подтверждения. Вам придёт уведомление'
  }
};

export const Default3: Story = {
  render: renderModal,
  args: {
    icon: <Done />,
    label: 'Ваше предложение создано',
    message: 'Теперь вы можете предложить обмен'
  }
};
