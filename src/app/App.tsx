import { Header } from '../stories/Header';
import { Footer } from '../widgets/Footer/Footer';
import styles from './App.css';
import { AppRoutes } from './AppRoutes';

const App = () => {
  return (
    <div className={styles}>
      <Header>
      <AppRoutes />
      <Footer />
    </div>
  )
}

export default App;
