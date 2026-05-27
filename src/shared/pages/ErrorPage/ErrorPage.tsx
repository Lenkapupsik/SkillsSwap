import styles from './ErrorPage.module.css';

type ErrorCode = 404 | 500;

type ErrorPageProps = {
  code: ErrorCode;
};

const errorMessages: Record<ErrorCode, { title: string; description: string }> = {
  404: {
    title: 'Страница не найдена',
    description:
      'К сожалению, эта страница недоступна. Вернитесь на главную страницу или попробуйте позже.'
  },
  500: {
    title: 'На сервере произошла ошибка',
    description: 'Попробуйте позже или вернитесь на главную страницу.'
  }
};

export function ErrorPage({ code }: ErrorPageProps) {
  const { title, description } = errorMessages[code];

  return (
    <section className={styles.errorPage}>
      <img
        className={styles.image}
        src={`/images/error-${code}.png`}
        alt={`Ошибка ${code}`}
      />

      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>

      <div className={styles.actions}>
        <button className={styles.secondaryButton} type="button">
          Сообщить об ошибке
        </button>
        <button className={styles.primaryButton} type="button">
          На главную
        </button>
      </div>
    </section>
  );
}