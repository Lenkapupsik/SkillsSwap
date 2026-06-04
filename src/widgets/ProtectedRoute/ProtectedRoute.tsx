import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { routes } from '../../app/routes';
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
    return (
      <Navigate to={'/authrequest'} state={{from: location.state?.from}}/>
    );
  }

  if (onlyUnAuth && user) {
    const from = location.state?.from || { pathname: routes.home };
    return <Navigate replace to={from} />;
  }

  return children;
};
