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
  errorMessage?: string;
};

export function SignInForm({
  className,
  submitButtonText = 'Далее',
  onSubmit,
  errorMessage
}: SignInFormProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleTogglePasswordVisibility = (): void => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <form
      className={clsx(styles.form, className)}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(email, password);
      }}
    >
      <div className={styles.socials}>
        <Button variant='ghost' className={styles.socialButton}>
          <Google />
          <span>Продолжить с Google</span>
        </Button>

        <Button variant='ghost' className={styles.socialButton}>
          <Apple />
          <span>Продолжить с Apple</span>
        </Button>
      </div>

      <div className={styles.divider}>
        <span>или</span>
      </div>

      <div className={styles.inputs}>
        <Input
          label='Email'
          value={email}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setEmail(e.target.value);
          }}
          placeholder='Введите email'
          status={errorMessage ? 'error' : 'default'}
        />

        <Input
          label='Пароль'
          type={isPasswordVisible ? 'text' : 'password'}
          value={password}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setPassword(e.target.value);
          }}
          placeholder='Введите ваш пароль'
          message={errorMessage && errorMessage}
          status={errorMessage ? 'error' : 'default'}
          rightButtonIcon={isPasswordVisible ? <EyeSlash /> : <Eye />}
          onRightButtonClick={handleTogglePasswordVisibility}
        />
      </div>

      <Button type='submit' className={styles.submitButton}>
        {submitButtonText}
      </Button>
    </form>
  );
}
