import styles from './ErrorPage.module.css';

type ErrorPageProps = {
  code: 400 | 404 | 500;
  title: string;
  description: string;
};

export function ErrorPage({ code, title, description }: ErrorPageProps) {
  return (
    <main className={styles.page}>
      <section className={styles.content}>
        <div className={styles.monitor}>
          <span className={styles.code}>{code}</span>
          <span className={styles.error}>ERROR</span>
        </div>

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
    </main>
  );
}