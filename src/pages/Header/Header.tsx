import { useSelector } from 'react-redux';
import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { getUserData } from '../../features/auth/authSlice';
import { useLocation } from 'react-router-dom';
import { routes } from '../../app/routes';

export const Header = () => {
  const user = useSelector(getUserData);
  const location = useLocation();

  let variant: 'default' | 'auth' | 'authPage' = 'default';

  if (location.pathname === routes.login) {
    variant = 'authPage';
  }

  return (
    <HeaderInteface
      variant={variant}
      isLoggedIn={user ? true : false}
      currentUser={user}
    />
  );
};
