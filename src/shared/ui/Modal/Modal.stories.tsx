import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Modal } from './Modal';

const meta: Meta<typeof Modal> = {
  title: 'Shared/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  }
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <h2>Модальное окно</h2>

        <p>
          Это базовая переиспользуемая модалка.
        </p>
      </Modal>
    );
  }
};

export const WithoutOverlay: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        withOverlay={false}
      >
        <h2>Модалка без overlay</h2>

        <p>
          Затемнение фона отключено.
        </p>
      </Modal>
    );
  }
};

export const WithoutOverlayClose: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        closeOnOverlay={false}
      >
        <h2>Закрытие по overlay отключено</h2>

        <p>
          Клик вне модалки не закроет окно.
        </p>
      </Modal>
    );
  }
};

export const WithoutEscClose: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        closeOnEsc={false}
      >
        <h2>Закрытие по ESC отключено</h2>

        <p>
          Клавиша Escape не закрывает окно.
        </p>
      </Modal>
    );
  }
};

export const FullLockedModal: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
      <Modal
        isOpen={isOpen}
        closeOnEsc={false}
        closeOnOverlay={false}
        onClose={() => setIsOpen(false)}
      >
        <h2>Создание пользователя</h2>

        <p>
          Эта модалка не закрывается по overlay и по ESC.
        </p>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
        >
          Закрыть
        </button>
      </Modal>
    );
  }
};
