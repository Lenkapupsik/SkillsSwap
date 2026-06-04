import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../shared/ui/Button/Button';
import { ProposalInfo } from '../ProposalInfo/ProposalInfo';
import { User } from '../../shared/assets/icons';
import styles from './AuthProposal.module.css';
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
        icon={<User />}
        label='Пожалуйста, войдите в аккаунт'
        message='Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми'
      >
        <Button
          type='button'
          variant={'secondary'}
          onClick={() => navigate(location.state?.from || routes.home)}
          className={styles.button}
        >
          Отмена
        </Button>
        <Button
          type='button'
          onClick={() => {
            navigate(routes.login, { state: { from: location.state?.from } });
          }}
          className={styles.button}
        >
          Войти
        </Button>
      </ProposalInfo>
    </Modal>
  );
};
