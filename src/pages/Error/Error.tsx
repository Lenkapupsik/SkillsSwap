import { useNavigate } from 'react-router-dom'
import styles from './Error.module.css'
import errorImage from '../../shared/assets/images/error_404.png'
import { Button } from '../../shared/ui/Button/Button'
import { Footer } from '../../widgets/Footer/Footer'
// import { Header } from '../../widgets/Header/Header'

export const Error = () => {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      {/* <Header /> */}
      <main className={styles.container} role="alert" aria-live="assertive">
        <img
          src={errorImage}
          alt="404 — страница не найдена"
          className={styles.illustration}
        />
        <h1 className={styles.title}>Страница не найдена</h1>
        <p className={styles.message}>
          К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже
        </p>
        <div className={styles.buttons}>
          <Button variant="secondary" onClick={() => console.log('Сообщить об ошибке')}>
            Сообщить об ошибке
          </Button>
          <Button variant="primary" onClick={() => navigate('/')}>
            На главную
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Error