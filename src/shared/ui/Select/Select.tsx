import clsx from 'clsx';
import { useState } from 'react';
import ReactSelect, {
  components,
  type DropdownIndicatorProps,
  type MultiValue,
  type OptionProps,
  type SingleValue,
  type ValueContainerProps
} from 'react-select';

import styles from './Select.module.css';

export type SelectOption = {
  value: string;
  label: string;
};

type SelectValue = string | string[] | null;

type SelectProps = {
  options?: SelectOption[];
  value: SelectValue;
  onChange?: (value: SelectValue) => void;
  label?: string;
  placeholder?: string;
  isMulti?: boolean;
  withInput?: boolean;
  className?: string;
};

type CustomDropdownIndicatorProps = DropdownIndicatorProps<SelectOption, boolean> & {
  showClearIcon: boolean;
  onClear: () => void;
};

function DropdownIndicator({
  showClearIcon,
  onClear,
  ...props
}: CustomDropdownIndicatorProps) {
  if (showClearIcon) {
    return (
      <components.DropdownIndicator {...props}>
        <button
          className={styles.clearButton}
          type='button'
          aria-label='Очистить поле'
          onMouseDown={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onClear();
          }}
        >
          <svg
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            aria-hidden='true'
          >
            <path
              d='M16.7438 8.28748L8.25847 16.7728C7.96856 17.0627 7.48772 17.0627 7.19781 16.7728C6.9079 16.4828 6.9079 16.002 7.19781 15.7121L15.6831 7.22682C15.973 6.93691 16.4538 6.93691 16.7438 7.22682C17.0337 7.51673 17.0337 7.99757 16.7438 8.28748Z'
              fill='currentColor'
            />
            <path
              d='M16.7438 16.7727C16.4538 17.0626 15.973 17.0626 15.6831 16.7727L7.19781 8.28741C6.9079 7.9975 6.9079 7.51666 7.19781 7.22675C7.48772 6.93684 7.96856 6.93684 8.25847 7.22675L16.7438 15.712C17.0337 16.0019 17.0337 16.4828 16.7438 16.7727Z'
              fill='currentColor'
            />
          </svg>
        </button>
      </components.DropdownIndicator>
    );
  }

  return (
    <components.DropdownIndicator {...props}>
      <svg width='18' height='10' viewBox='0 0 18 10' fill='none' aria-hidden='true'>
        <path
          d='M1 1L9 9L17 1'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        />
      </svg>
    </components.DropdownIndicator>
  );
}

function Option(props: OptionProps<SelectOption, boolean>) {
  return (
    <components.Option {...props}>
      {props.selectProps.isMulti && (
        <span className={styles.checkbox} aria-hidden='true'>
          {props.isSelected && <span className={styles.checkboxChecked} />}
        </span>
      )}

      {props.label}
    </components.Option>
  );
}

function ValueContainer(props: ValueContainerProps<SelectOption, boolean>) {
  const selectedCount = props.getValue().length;

  if (!props.selectProps.isMulti) {
    return <components.ValueContainer {...props} />;
  }

  return (
    <components.ValueContainer {...props}>
      {selectedCount > 0 ? (
        <span className={styles.selectedValue}>Выбрано: {selectedCount}</span>
      ) : (
        <span className={styles.placeholder}>{props.selectProps.placeholder}</span>
      )}

      {Array.isArray(props.children) ? props.children[1] : props.children}
    </components.ValueContainer>
  );
}

function getSelectValue(options: SelectOption[], value: SelectValue, isMulti: boolean) {
  if (isMulti && Array.isArray(value)) {
    return options.filter((option) => value.includes(option.value));
  }

  if (!isMulti && typeof value === 'string') {
    return options.find((option) => option.value === value) ?? null;
  }

  return isMulti ? [] : null;
}

export function Select({
  options = [],
  value,
  onChange,
  label,
  placeholder = 'Не указан',
  isMulti = false,
  withInput = false,
  className
}: SelectProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const selectedValue = getSelectValue(options, value, isMulti);

  const handleChange = (newValue: SingleValue<SelectOption> | MultiValue<SelectOption>) => {
    if (isMulti) {
      onChange?.((newValue as MultiValue<SelectOption>).map((option) => option.value));
      return;
    }

    onChange?.((newValue as SingleValue<SelectOption>)?.value ?? null);
    setInputValue('');
  };

  return (
    <div className={clsx(styles.wrapper, className)}>
      {label && <span className={styles.label}>{label}</span>}

      <ReactSelect<SelectOption, boolean>
        className={styles.select}
        classNamePrefix='skill-select'
        unstyled
        options={options}
        value={selectedValue}
        onChange={handleChange}
        placeholder={placeholder}
        isMulti={isMulti}
        isClearable={false}
        isSearchable={withInput}
        inputValue={withInput ? inputValue : undefined}
        onInputChange={(newValue, actionMeta) => {
          if (actionMeta.action === 'input-change') {
            setInputValue(newValue);
          }
        }}
        closeMenuOnSelect={!isMulti}
        hideSelectedOptions={false}
        onMenuOpen={() => setIsMenuOpen(true)}
        onMenuClose={() => setIsMenuOpen(false)}
        components={{
          DropdownIndicator: (props) => (
            <DropdownIndicator
              {...props}
              showClearIcon={withInput && isMenuOpen}
              onClear={() => setInputValue('')}
            />
          ),
          ValueContainer,
          Option
        }}
        noOptionsMessage={() => 'Список опций отсутствует'}
      />
    </div>
  );
}