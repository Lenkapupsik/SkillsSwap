import { type ChangeEvent } from 'react';
import { Input } from '../Input/Input';

type SearchInputProps = {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
  label?: string;
  placeholder?: string;
  message?: string;
  status?: 'default' | 'error' | 'success';
};

export function SearchInput({
  value,
  onChange,
  onClear,
  label,
  placeholder = 'Искать',
  message,
  status = 'default'
}: SearchInputProps) {
  const hasValue = value.length > 0;

  return (
    <Input
      value={value}
      onChange={onChange}
      label={label}
      placeholder={placeholder}
      message={message}
      status={status}
      type='text'
      appearance='borderless'
      leftIcon={<img src='/search.svg' alt='' />}
      rightButtonIcon={hasValue ? <img src='/cross.svg' alt='' /> : undefined}
      onRightButtonClick={hasValue ? onClear : undefined}
      rightButtonAriaLabel={hasValue ? 'Очистить поле' : undefined}
    />
  );
}
