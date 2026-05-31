import styles from './ProgressBar.module.css';

const Icon = () => (
  <svg
    className={styles.icon}
    width='60'
    height='4'
    viewBox='0 0 60 4'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect width='60' height='4' rx='2' fill='#E4E8DF' />
  </svg>
);

type ProgressBarProps = {
  totalSteps: number;
  currentStep: number;
};

export function ProgressBar({ totalSteps, currentStep }: ProgressBarProps) {
  const progressBar = [];

  for (let i = 0; i < totalSteps; i++) {
    if (i < currentStep) {
      progressBar.push(
        <div className={styles.complete} key={i}>
          <Icon />
        </div>
      );
      continue;
    }
    progressBar.push(
      <div className={styles.in_progress}>
        <Icon />
      </div>
    );
  }

  return <div className={styles.progress_bar}>{progressBar}</div>;
}
