import styles from './About.module.css';

export function About() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>О проекте</h1>
        <p className={styles.subtitle}>
          SkillSwap — платформа для обмена навыками между людьми. Ты учишь
          других тому, что умеешь, а взамен учишься тому, что хочешь.
        </p>
      </section>

      <section className={styles.howItWorks}>
        <h2 className={styles.sectionTitle}>Как это работает</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <span className={styles.stepNumber}>1</span>
            <h3 className={styles.stepTitle}>Публикуй навык</h3>
            <p className={styles.stepText}>
              Расскажи чему можешь научить и чему хочешь научиться сам
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>2</span>
            <h3 className={styles.stepTitle}>Находи пары</h3>
            <p className={styles.stepText}>
              Сервис подбирает людей с взаимно подходящими навыками
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNumber}>3</span>
            <h3 className={styles.stepTitle}>Обменивайся</h3>
            <p className={styles.stepText}>
              Отправляй заявки и договаривайся об обмене знаниями
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
