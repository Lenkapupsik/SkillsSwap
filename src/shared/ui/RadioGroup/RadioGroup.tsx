import React from 'react';
import clsx from 'clsx';
import { RadioButton } from '../RadioButton/RadioButton';
import styles from './RadioGroup.module.css';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  direction?: 'horizontal' | 'vertical';
  className?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  onChange,
  direction = 'horizontal',
  className = '',
}: RadioGroupProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <div
      className={clsx(
        styles.radioGroup,
        styles[direction],
        className
      )}
      role="radiogroup"
      aria-label={name}
    >
      {options.map((option) => (
        <RadioButton
          key={option.value}
          id={`${name}-${option.value}`}
          name={name}
          value={option.value}
          label={option.label}
          isSelected={value === option.value}
          onChange={handleChange}
        />
      ))}
    </div>
  );
}