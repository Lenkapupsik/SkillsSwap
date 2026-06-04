import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '../../app/routes';
import type { TUser } from '../../widgets/FiltersPanel';

type HeaderProps = {
  user?: TUser;
};

export const Header = ({ user }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  let variant: 'default' | 'auth' | 'authPage' = user ? 'auth' : 'default';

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
