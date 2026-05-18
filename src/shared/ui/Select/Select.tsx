import { useState } from 'react';
import type { ReactNode } from 'react';

import styles from './Select.module.css';

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  options?: SelectOption[];
  value: string;
  onChange?: (value: string) => void;
  label?: string;
  isMulti?: boolean;
  children?: ReactNode;
  className?: string;
};

export function Select({
  options = [],
  value,
  onChange,
  label,
  isMulti = false,
  children,
  className
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((option) => option.value === value);

  const selectedText = selectedOption?.label ?? value;

  const handleSelect = (optionValue: string) => {
    onChange?.(optionValue);

    if (!isMulti) {
      setIsOpen(false);
    }
  };

  return (
    <div className={`${styles.wrapper} ${className ?? ''}`}>
      {label && <span className={styles.label}>{label}</span>}

      <div className={styles.select}>
        <button
          className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ''}`}
          type='button'
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span
            className={`${styles.selectedText} ${
              value ? styles.selectedValue : ''
            }`}
          >
            {selectedText}
          </span>

          <svg
            className={`${styles.arrow} ${
              isOpen ? styles.arrowOpen : ''
            }`}
            width='18'
            height='10'
            viewBox='0 0 18 10'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            aria-hidden='true'
          >
            <path
              d='M1 1L9 9L17 1'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </button>

        {isOpen && (
          <div className={styles.dropdown}>
            {isMulti ? (
              children
            ) : (
              <ul className={styles.optionsList}>
                {options.map((option) => {
                  const isSelected = option.value === value;

                  return (
                    <li key={option.value}>
                      <button
                        className={`${styles.option} ${
                          isSelected ? styles.optionSelected : ''
                        }`}
                        type='button'
                        onClick={() => handleSelect(option.value)}
                      >
                        {option.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}