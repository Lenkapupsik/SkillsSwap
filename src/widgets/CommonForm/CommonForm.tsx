import { RegistrationProgress } from '../RegistrationProgress/RegistrationProgress';
import styles from './CommonForm.module.css';

type ImageData = {
  src: string;
  alt: string;
};

type CommonFormProps = {
  title: string;
  description: string;
  img: ImageData;
  totalSteps: number;
  currentStep: number;
  children?: React.ReactNode;
};

export function CommonForm({
  title,
  description,
  img,
  totalSteps,
  currentStep,
  children
}: CommonFormProps) {
  return (
    <section className={styles.form_container}>
      <div className={styles.form_progress_bar}>
        <RegistrationProgress
          totalSteps={totalSteps}
          currentStep={currentStep}
        />
      </div>
      <div className={styles.form_container_wrapper}>
        <div className={styles.form_container_content}>
          {children && children}
        </div>
        <div className={styles.form_container_help}>
          <img
            src={img.src}
            alt={img.alt}
            className={styles.form_container_image}
          />
          <div className={styles.form_container_help_container}>
            <h2 className={styles.form_container_title}>{title}</h2>
            <p className={styles.form_container_description}>{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
