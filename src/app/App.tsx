import { useDispatch } from 'react-redux';
import { Footer } from '../pages/Footer/Footer';
import { Header } from '../pages/Header/Header';
import './App.css';
import { AppRoutes } from './AppRoutes';
import { useEffect } from 'react';
import type { AppDispatch } from './store';
import { fetchCategories } from '../features/skill/categoriesSlice';
import { fetchSubCategories } from '../features/skill/subCategoriesSlice';
import { fetchTowns } from '../features/user/townSlice';
import { fetchUsers } from '../features/user/userSlice';

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchSubCategories());
    dispatch(fetchTowns());
    dispatch(fetchUsers());
  }, []);

  return (
    <>
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
};

export default App;
