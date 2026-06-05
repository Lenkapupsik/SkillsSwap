import { ProgressBar } from '../../shared/ui/ProgressBar/ProgressBar';
import styles from './RegistrationProgress.module.css';

type RegistrationProgressProps = {
  totalSteps: number;
  currentStep: number;
};

export function RegistrationProgress({
  totalSteps,
  currentStep
}: RegistrationProgressProps) {
  let done = currentStep;
  if (currentStep > totalSteps) {
    done = totalSteps;
  } else if (currentStep < 1) {
    done = 1;
  }

  return (
    <div className={styles.progress_container}>
      <p className={styles.progress_header}>
        Шаг {done} из {totalSteps}
      </p>
      <ProgressBar totalSteps={totalSteps} currentStep={done} key={currentStep}/>
    </div>
  );
}
