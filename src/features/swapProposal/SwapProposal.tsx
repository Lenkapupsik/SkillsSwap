import { useNavigate } from 'react-router-dom';
import { Button } from '../../shared/ui/Button/Button';
import { ProposalInfo } from '../../widgets/ProposalInfo/ProposalInfo';
import { Notification } from '../../shared/assets/icons';
import styles from './SwapProposal.module.css';

import { Modal } from '../../shared/ui/Modal/Modal';
import { useState } from 'react';

export const SwapProposal = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      closeOnOverlay={false}
      closeOnEsc={false}
      bordered={false}
    >
      <ProposalInfo
        icon={<Notification />}
        label='Вы предложили обмен'
        message='Теперь дождитесь подтверждения. Вам придёт уведомление'
      >
        <Button
          type='button'
          onClick={() => navigate(-1)}
          className={styles.button}
        >
          Готово
        </Button>
      </ProposalInfo>
    </Modal>
  );
};
