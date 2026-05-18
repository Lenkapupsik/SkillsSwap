import { useEffect, useMemo, useRef, useState } from 'react';
import { Input } from '../Input/Input';
import styles from './SelectInput.module.css';

type CityOption = {
  id: number;
  name: string;
};

type SelectInputProps = {
  options: CityOption[];
  onSelect?: (option: CityOption) => void;
  label?: string;
  placeholder?: string;
  message?: string;
  status?: 'default' | 'error' | 'success';
};

export function SelectInput({
  options,
  onSelect,
  label,
  placeholder = 'Не указан',
  message,
  status = 'default'
}: SelectInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredOptions = useMemo(() => {
    const normalizedInputValue = inputValue.trim().toLowerCase();

    if (!normalizedInputValue) {
      return options;
    }

    return options.filter((option) =>
      option.name.toLowerCase().includes(normalizedInputValue)
    );
  }, [inputValue, options]);

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(event.target.value);
    setIsOpen(true);
  }

  function handleRightIconClick() {
    if (inputValue) {
      setInputValue('');
      setIsOpen(false);
      return;
    }

    setIsOpen((prev) => !prev);
  }

  function handleOptionClick(option: CityOption) {
    setInputValue(option.name);
    setIsOpen(false);
    onSelect?.(option);
  }

  const rightIcon = inputValue ? (
    <img src='/cross.svg' alt='' />
  ) : (
    <img src={isOpen ? '/chevron-up.svg' : '/chevron-down.svg'} alt='' />
  );

  const rightIconAriaLabel = inputValue
    ? 'Очистить поле'
    : isOpen
      ? 'Скрыть список'
      : 'Показать список';

  return (
    <div className={styles.root} ref={rootRef}>
      <div className={`${styles.select} ${isOpen ? styles.open : ''}`}>
        <div className={styles.control}>
          <Input
            value={inputValue}
            onChange={handleInputChange}
            label={label}
            placeholder={placeholder}
            message={message}
            status={status}
            rightButtonIcon={rightIcon}
            onRightButtonClick={handleRightIconClick}
            rightButtonAriaLabel={rightIconAriaLabel}
          />
        </div>

        {isOpen ? (
          <ul className={styles.list}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li
                  key={option.id}
                  className={styles.option}
                  onClick={() => handleOptionClick(option)}
                >
                  {option.name}
                </li>
              ))
            ) : (
              <li className={styles.empty}>Ничего не найдено</li>
            )}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
