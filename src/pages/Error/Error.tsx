import { useNavigate } from 'react-router-dom';
import styles from './Error.module.css';
import { Footer } from '../../widgets/Footer/Footer';
import { ErrorMessage } from '../../widgets/ErrorMessage/ErrorMessage';
// import { Header } from '../../widgets/Header/Header'

type ErrorProps = {
  errorCode: 404 | 500;
};

export const Error = ({ errorCode }: ErrorProps) => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  const handleReport = () => {
    navigate('/');
  };

  return (
    <div className={styles.page}>
      {/* <Header /> */}
      <ErrorMessage
        code={errorCode}
        onReport={handleReport}
        onHome={handleGoHome}
      />
      <Footer />
    </div>
  );
};
