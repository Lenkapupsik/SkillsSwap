import clsx from 'clsx';
import { useRef, useState } from 'react';
import type { ChangeEvent, ReactNode, RefObject } from 'react';

import { useOutsideClickClose } from '../../hooks/useOutsideClickClose';

import styles from './Select.module.css';

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  options?: SelectOption[];
  value: string | null;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  isMulti?: boolean;
  withInput?: boolean;
  inputValue?: string;
  onInputChange?: (value: string) => void;
  children?: ReactNode;
  className?: string;
};

export function Select({
  options = [],
  value,
  onChange,
  label,
  placeholder = 'Не указан',
  isMulti = false,
  withInput = false,
  inputValue = '',
  onInputChange,
  children,
  className
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useOutsideClickClose({
    isOpen,
    onChange: setIsOpen,
    rootRef: rootRef as RefObject<HTMLDivElement>
  });

  const selectedOption = options.find((option) => option.value === value);
  const selectedText = isMulti ? value ?? placeholder : selectedOption?.label ?? placeholder;
  const hasValue = Boolean(value);

  const handleSelect = (optionValue: string) => {
    onChange?.(optionValue);

    if (!isMulti) {
      setIsOpen(false);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onInputChange?.(event.target.value);
    setIsOpen(true);
  };

  return (
    <div ref={rootRef} className={clsx(styles.wrapper, className)}>
      {label && <span className={styles.label}>{label}</span>}

      <div className={styles.select}>
        <button
          className={clsx(styles.trigger, isOpen && styles.triggerOpen)}
          type='button'
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {withInput ? (
            <input
              className={styles.input}
              value={inputValue}
              placeholder={placeholder}
              onChange={handleInputChange}
              onClick={(event) => {
                event.stopPropagation();
                setIsOpen(true);
              }}
            />
          ) : (
            <span className={clsx(styles.selectedText, hasValue && styles.selectedValue)}>
              {selectedText}
            </span>
          )}

          {withInput && isOpen ? (
            <button
              className={styles.clearButton}
              type='button'
              aria-label='Очистить поле'
              onClick={(event) => {
                event.stopPropagation();
                onInputChange?.('');
                onChange?.('');
              }}
            >
              <svg
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                aria-hidden='true'
              >
                <path
                  d='M4 4L12 12'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                />
                <path
                  d='M12 4L4 12'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                />
              </svg>
            </button>
          ) : (
            <svg
              className={clsx(styles.arrow, isOpen && styles.arrowOpen)}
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
          )}
        </button>

        {isOpen && (
          <div className={styles.dropdown}>
            {isMulti ? (
              children
            ) : (
              <ul className={styles.optionsList}>
                {options.length > 0 ? (
                  options.map((option) => {
                    const isSelected = option.value === value;

                    return (
                      <li key={option.value}>
                        <button
                          className={clsx(styles.option, isSelected && styles.optionSelected)}
                          type='button'
                          onClick={() => handleSelect(option.value)}
                        >
                          {option.label}
                        </button>
                      </li>
                    );
                  })
                ) : (
                  <li className={styles.emptyOption}>Список опций отсутствует</li>
                )}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}