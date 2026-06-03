import { useDispatch, useSelector } from 'react-redux';
import { Footer } from '../pages/Footer/Footer';
import { Header } from '../pages/Header/Header';
import './App.css';
import { AppRoutes } from './AppRoutes';
import { useEffect } from 'react';
import type { AppDispatch } from './store';
import { fetchCategories } from '../features/skill/categoriesSlice';
import { fetchSubCategories } from '../features/skill/subCategoriesSlice';
import { fetchTowns } from '../features/user/townSlice';
import {
  fetchUsers,
  fetchUsersSortedByCreatedAt,
  fetchUsersSortedByLike,
  getUsers
} from '../features/user/userSlice';
import { Preloader } from '../shared/ui/Preloader/Preloader';
import { getUserData } from '../features/auth/authSlice';

const App = () => {
  const users = useSelector(getUsers);
  const user = useSelector(getUserData);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchSubCategories());
    dispatch(fetchTowns());
    dispatch(fetchUsers());
    dispatch(fetchUsersSortedByCreatedAt());
    dispatch(fetchUsersSortedByLike());
  }, [dispatch]);

  return (
    <div className='main'>
      <Header user={user} />
      {users.isAllUsersLoading ? (
        <Preloader />
      ) : users.error ? (
        users.error
      ) : (
        <AppRoutes />
      )}
      <Footer />
    </div>
  );
};

export default App;
