import { useSelector } from 'react-redux';
import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { getUserData } from '../../features/auth/authSlice';

export const Header = () => {
  const user = useSelector(getUserData);
  return (
    <HeaderInteface variant={user ? 'auth' : 'default'} currentUser={user} />
  );
};
