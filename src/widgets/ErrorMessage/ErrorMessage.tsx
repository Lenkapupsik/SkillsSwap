import styles from './ErrorMessage.module.css';
import src404 from '../../shared/assets/images/error_404.png';
import src500 from '../../shared/assets/images/error_500.png';
import { Button } from '../../shared/ui/Button/Button';

type ErrorMessageProps = {
  code: 404 | 500;
  onReport: () => void;
  onHome: () => void;
};

const errorMap = {
  404: {
    title: 'Страница не найдена',
    description:
      'К сожалению, эта страница недоступна. Вернитесь на главную или попробуйте позже',
    src: src404
  },
  500: {
    title: 'На сервере произошла ошибка',
    description: 'Попробуйте позже или вернитесь на главную страницу',
    src: src500
  }
} as const;

export function ErrorMessage({ code, onReport, onHome }: ErrorMessageProps) {
  const { title, description, src } = errorMap[code];

  return (
    <section className={styles.content}>
      <img src={src} alt={`Ошибка ${code}`} className={styles.error_picture} />
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      <div className={styles.actions}>
        <Button onClick={onReport} className='error_button' variant='secondary'>
          Сообщить об ошибке
        </Button>
        <Button onClick={onHome} className='error_button'>
          На главную
        </Button>
      </div>
    </section>
  );
}
