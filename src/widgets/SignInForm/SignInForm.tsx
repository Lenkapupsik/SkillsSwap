import clsx from 'clsx';
import { useState, type ChangeEvent } from 'react';

import { Apple, Eye, EyeSlash, Google } from '../../shared/assets/icons';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';

import styles from './SignInForm.module.css';

type SignInFormProps = {
  className?: string;
  submitButtonText?: string;
  onSubmit?: (email: string, password: string) => void;
};

export function SignInForm({
  className,
  submitButtonText = 'Далее',
  onSubmit,
}: SignInFormProps) {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const [passwordError, setPasswordError] = useState<string>('');

  const handleTogglePasswordVisibility = (): void => {
    setIsPasswordVisible((prev) => !prev);
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (password.length < 8) {
      setPasswordError('Пароль должен содержать не менее 8 знаков');
      return;
    }

    setPasswordError('');
    onSubmit?.(email, password);
  };

  return (
    <form className={clsx(styles.form, className)} onSubmit={handleSubmit}>
      <div className={styles.socials}>
        <Button variant="ghost" className={styles.socialButton}>
          <Google />
          <span>Продолжить с Google</span>
        </Button>

        <Button variant="ghost" className={styles.socialButton}>
          <Apple />
          <span>Продолжить с Apple</span>
        </Button>
      </div>

      <div className={styles.divider}>
        <span>или</span>
      </div>

      <div className={styles.inputs}>
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
          placeholder="Введите email"
        />

        <Input
          label="Пароль"
          type={isPasswordVisible ? 'text' : 'password'}
          value={password}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            setPassword(value);

            if (value.length > 0 && value.length < 8) {
              setPasswordError('Пароль должен содержать не менее 8 знаков');
            } else {
              setPasswordError('');
            }
          }}
          placeholder="Придумайте надёжный пароль"
          message={
            passwordError || 'Пароль должен содержать не менее 8 символов'
          }
          rightButtonIcon={isPasswordVisible ? <EyeSlash /> : <Eye />}
          onRightButtonClick={handleTogglePasswordVisibility}
        />
      </div>

      <Button type="submit" className={styles.submitButton}>
        {submitButtonText}
      </Button>
    </form>
  );
}