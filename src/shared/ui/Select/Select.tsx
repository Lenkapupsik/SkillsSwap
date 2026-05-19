import { useState } from 'react';

import styles from './Select.module.css';

type SelectOption = {
    value: string;
    label: string;
};

type SelectProps = {
    options: SelectOption[];
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
};

export function Select({ options, value, onChange, placeholder = 'Не указан' }: SelectProps) {
    const [isOpen, setIsOpen] = useState(false);

    const selectedOption = options.find((option) => option.value === value);
    const selectedLabel = selectedOption?.label ?? placeholder;

    const handleSelect = (optionValue: string) => {
        onChange?.(optionValue);
        setIsOpen(false);
    };

    return (
        <div className={styles.select}>
            <button
                className={`${styles.button} ${isOpen ? styles.buttonOpen : ''}`}
                type='button'
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className={styles.selectedText}>{selectedLabel}</span>
                <span className={isOpen ? styles.arrowOpen : styles.arrow} />
            </button>

            {isOpen && (
                <ul className={styles.list}>
                    {options.map((option) => (
                        <li className={styles.item} key={option.value}>
                            <button
                                className={styles.option}
                                type='button'
                                onClick={() => handleSelect(option.value)}
                            >
                                {option.label}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}