import { Footer } from '../pages/Footer/Footer';
import { Header } from '../pages/Header/Header';
import './App.css';
import { AppRoutes } from './AppRoutes';

const App = () => {
  return (
    <>
      <Header />
      <AppRoutes />
      <Footer />
    </>
  );
};

export default App;
