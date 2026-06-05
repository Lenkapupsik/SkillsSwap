import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../shared/ui/Button/Button';
import { ProposalInfo } from '../ProposalInfo/ProposalInfo';
import { Done } from '../../shared/assets/icons';
import styles from './NewSkillComplete.module.css';
import routes from '../../app/routes';
import { Modal } from '../../shared/ui/Modal/Modal';
import { useState } from 'react';

export const AuthProposal = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  console.log(location);
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      closeOnOverlay={false}
      closeOnEsc={false}
      bordered={false}
    >
      <ProposalInfo
        icon={<Done />}
        label='Важе предложение создано'
        message='Теперь вы можете предложить обмен'
      >
        <Button
          type='button'
          onClick={() => navigate(routes.home)}
          className={styles.button}
        >
          Готово
        </Button>
      </ProposalInfo>
    </Modal>
  );
};
