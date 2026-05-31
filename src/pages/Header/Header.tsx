import { useSelector } from 'react-redux';
import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { getUserData } from '../../features/auth/authSlice';
import { getForm } from '../../features/skill/newSkillSlice';

export const Header = () => {
  const user = useSelector(getUserData);
  const newSkill = useSelector(getForm);

  let variant: 'default' | 'auth' | 'authPage' = 'default';

  if (user) {
    variant = 'auth';
  }
  if (newSkill.isOpen) {
    variant = 'authPage';
  }

  return <HeaderInteface variant={variant} />;
};
