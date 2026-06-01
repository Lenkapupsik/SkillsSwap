import { useSelector } from 'react-redux';
import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { getUserData } from '../../features/auth/authSlice';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '../../app/routes';

export const Header = () => {
  const user = useSelector(getUserData);
  const location = useLocation();
  const navigate = useNavigate();

  let variant: 'default' | 'auth' | 'authPage' = 'default';

  if (location.pathname === routes.login) {
    variant = 'authPage';
  }

  return (
    <HeaderInteface
      onCloseClick={() => navigate(routes.home)}
      variant={variant}
      isLoggedIn={user ? true : false}
      currentUser={user}
    />
  );
};
