import { useState, type ChangeEvent } from 'react';
import { Input } from '../Input/Input';

type PasswordInputProps = {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  message?: string;
  status?: 'default' | 'error' | 'success';
};

export function PasswordInput({
  value,
  onChange,
  label,
  placeholder,
  message,
  status = 'default'
}: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  function handleTogglePasswordVisibile() {
    setIsPasswordVisible((prev) => !prev);
  }
  return (
    <Input
      value={value}
      onChange={onChange}
      label={label}
      placeholder={placeholder}
      message={message}
      status={status}
      type={isPasswordVisible ? 'text' : 'password'}
      rightButtonIcon={
        <img src={isPasswordVisible ? '/eye-slash.svg' : '/eye.svg'} alt='' />
      }
      onRightButtonClick={handleTogglePasswordVisibile}
      rightButtonAriaLabel={
        isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'
      }
    />
  );
}
