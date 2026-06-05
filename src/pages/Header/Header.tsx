import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { useLocation, useNavigate } from 'react-router-dom';
import { routes } from '../../app/routes';
import type { TUser } from '../../widgets/FiltersPanel';
import { useDispatch, useSelector } from 'react-redux';
import { getSearchValue, setSearchValue } from '../../features/user/userSlice';
import type { AppDispatch } from '../../app/store';

type HeaderProps = {
  user?: TUser;
};

export const Header = ({ user }: HeaderProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const searchValue = useSelector(getSearchValue);

  let variant: 'default' | 'auth' | 'authPage' = user ? 'auth' : 'default';

  if (location.pathname === routes.login) {
    variant = 'authPage';
  }

  const handleSearchChange = (value: string) => {
    dispatch(setSearchValue(value));
  };

  return (
    <HeaderInteface
      onCloseClick={() => navigate(routes.home)}
      variant={variant}
      isLoggedIn={user ? true : false}
      currentUser={user}
      searchValue={searchValue}
      onSearchChange={handleSearchChange}
    />
  );
};
