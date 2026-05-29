import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { routes } from '../../app/Routes';
import { getAuthStatus, getUserData } from '../../features/auth/authSlice';

type ProtectedRouteProps = {
  onlyUnAuth?: boolean;
  children: React.ReactElement;
};

export const ProtectedRoute = ({
  children,
  onlyUnAuth
}: ProtectedRouteProps) => {
  const { authRequest } = useSelector(getAuthStatus);
  const user = useSelector(getUserData);
  const location = useLocation();

  if (authRequest) {
    return <Preloader />;
  }

  if (!user && !onlyUnAuth) {
    return <Navigate replace to={routes.login} state={{ from: location }} />;
  }

  if (onlyUnAuth && user) {
    const from = location.state?.from || { pathname: '/' };
    return <Navigate replace to={from} />;
  }

  return children;
};
