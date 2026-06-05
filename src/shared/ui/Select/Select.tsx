import clsx from 'clsx';
import { useState } from 'react';
import ReactSelect, { components } from 'react-select';
import type {
  DropdownIndicatorProps,
  MultiValue,
  SingleValue,
  StylesConfig,
  ValueContainerProps
} from 'react-select';

import styles from './Select.module.css';

export type SelectOption = {
  value: string;
  label: string;
};

type SelectValue = string | string[] | null;

type SelectProps = {
  options: SelectOption[];
  value?: SelectValue;
  onChange?: (value: SelectValue) => void;
  label?: string;
  placeholder?: string;
  isMulti?: boolean;
  isSearchable?: boolean;
  isDisabled?: boolean;
  autoFocus?: boolean;
  name?: string;
  className?: string;
  classNamePrefix?: string;
  noOptionsMessage?: () => string;
  errorMessage?: string;
};

const selectStyles: StylesConfig<SelectOption, boolean> = {
  control: (base, state) => ({
    ...base,
    minHeight: '48px',
    padding: '12px 20px',
    border: 'none',
    borderBottom: state.menuIsOpen ? 'none' : '1px solid var(--border-color, #e4e8df)',
    borderTopRightRadius: '12px',
    borderTopLeftRadius: '12px',
    borderBottomRightRadius: state.menuIsOpen ? 'none' : '12px',
    borderBottomLeftRadius: state.menuIsOpen ? 'none' : '12px',
    backgroundColor: 'var(--bg-color, #f9faf7)',
    boxShadow: 'none',
    outline: 'none',
    cursor: 'pointer',
    transition: 'none',
    '&:hover': {
      border: 'none',
      borderBottom: state.menuIsOpen ? 'none' : '1px solid var(--border-color, #e4e8df)',
      boxShadow: 'none',
      outline: 'none',
    },
  }),

  valueContainer: (base) => ({
    ...base,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    padding: 0
  }),

  placeholder: (base, state) => ({
    ...base,
    margin: 0,
    color: 'var(--caption-color, #69735d)',
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.02em',
    display: state.selectProps.isSearchable && (state.isFocused || state.selectProps.inputValue)
      ? 'none'
      : 'block',
  }),

  singleValue: (base, state) => ({
    ...base,
    margin: 0,
    color:
      state.data.value === 'not-specified'
        ? 'var(--caption-color, #69735d)'
        : 'var(--main-font-color, #253017)',
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.02em',
  }),

  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
    color: 'var(--main-font-color, #253017)',
    caretColor: 'var(--action-color, #508826)'
  }),

  indicatorSeparator: () => ({
    display: 'none'
  }),

  indicatorsContainer: (base) => ({
    ...base,
    paddingRight: '0',
    alignItems: 'center'
  }),

  dropdownIndicator: (base, state) => ({
    ...base,
    padding: 0,
    color: 'var(--main-font-color, #253017)',
    transform: state.selectProps.menuIsOpen ? 'rotate(180deg)' : undefined,
    transition: 'transform 0.2s ease',
    ':hover': {
      color: 'var(--main-font-color, #253017)'
    }
  }),

  clearIndicator: () => ({
    display: 'none'
  }),

  menu: (base) => ({
    ...base,
    marginTop: 0,
    marginBottom: 0,
    borderLeft: '1px solid var(--caption-color, #69735d)',
    borderRight: '1px solid var(--caption-color, #69735d)',
    borderBottom: '1px solid var(--caption-color, #69735d)',
    borderBottomRightRadius: '12px',
    borderBottomLeftRadius: '12px',
    backgroundColor: 'var(--bg-color, #f9faf7)',
    boxShadow: 'none',
    position: 'relative',
    outline: 'none'
  }),

  menuList: (base) => ({
    ...base,
    maxHeight: '220px',
    padding: '12px 0',
    border: 'none',
    borderRadius: 0,
    boxShadow: 'none'
  }),

  option: (base, state) => ({
    ...base,
    minHeight: '32px',
    padding: '4px 20px',
    color: state.isSelected
      ? 'var(--action-color, #508826)'
      : 'var(--main-font-color, #253017)',
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0.02em',
    backgroundColor: state.isFocused
      ? 'var(--border-color, #e4e8df)'
      : 'transparent',
    cursor: 'pointer',
    ':active': {
      ...base[':active'],
      backgroundColor: 'var(--action-color, #508826)'
    }
  }),

  multiValue: () => ({
    display: 'none'
  }),

  multiValueRemove: () => ({
    display: 'none'
  }),

  noOptionsMessage: (base) => ({
    ...base,
    padding: '4px 20px',
    color: 'var(--caption-color, #69735d)',
    fontSize: '16px',
    lineHeight: '24px',
    textAlign: 'left'
  })
};

function DropdownIndicator(
  props: DropdownIndicatorProps<SelectOption, boolean> & {
    showClearIcon: boolean;
    onClear: () => void;
  }
) {
  if (props.showClearIcon) {
    return (
      <components.DropdownIndicator {...props}>
        <button
          className={styles.clearButton}
          type='button'
          aria-label='Очистить поле'
          onMouseDown={(event) => {
            event.preventDefault();
            event.stopPropagation();
            props.onClear();
          }}
        >
          <svg width='24' height='24' viewBox='0 0 24 24' fill='none'>
            <path
              d='M16.7438 8.28748L8.25847 16.7728C7.96856 17.0627 7.48772 17.0627 7.19781 16.7728C6.9079 16.4828 6.9079 16.002 7.19781 15.7121L15.6831 7.22682C15.973 6.93691 16.4538 6.93691 16.7438 7.22682C17.0337 7.51673 17.0337 7.99757 16.7438 8.28748Z'
              fill='currentColor'
              stroke='currentColor'
              strokeWidth='0.7'
            />
            <path
              d='M16.7438 16.7727C16.4538 17.0626 15.973 17.0626 15.6831 16.7727L7.19781 8.28741C6.9079 7.9975 6.9079 7.51666 7.19781 7.22675C7.48772 6.93684 7.96856 6.93684 8.25847 7.22675L16.7438 15.712C17.0337 16.0019 17.0337 16.4828 16.7438 16.7727Z'
              fill='currentColor'
              stroke='currentColor'
              strokeWidth='0.7'
            />
          </svg>
        </button>
      </components.DropdownIndicator>
    );
  }

  return (
    <components.DropdownIndicator {...props}>
      <svg width='18' height='10' viewBox='0 0 18 10' fill='none'>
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

function getSelectValue(options: SelectOption[], value: SelectValue, isMulti?: boolean) {
  if (isMulti && Array.isArray(value)) {
    return options.filter((option) => value.includes(option.value));
  }

  if (!isMulti && typeof value === 'string') {
    return options.find((option) => option.value === value) ?? null;
  }

  return isMulti ? [] : null;
}

export function Select({
  options,
  value = null,
  onChange,
  label,
  placeholder = 'Не указан',
  isMulti = false,
  isSearchable = false,
  isDisabled = false,
  autoFocus = false,
  name,
  className,
  classNamePrefix = 'react-select',
  noOptionsMessage = () => 'Список опций отсутствует',
  errorMessage
}: SelectProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [err, setErr] = useState(false); // ← показываем ошибку только после взаимодействия

  const selectedValue = getSelectValue(options, value, isMulti);

  const handleChange = (newValue: SingleValue<SelectOption> | MultiValue<SelectOption>) => {
    if (isMulti) {
      const newValues = (newValue as MultiValue<SelectOption>).map(
        (option) => option.value
      );
      setErr(newValues.length === 0);
      onChange?.(newValues);
      return;
    }

    const newVal = (newValue as SingleValue<SelectOption>)?.value ?? null;
    setErr(newVal === null);
    onChange?.(newVal);
  };

  return (
    <label className={clsx(styles.wrapper, className)}>
      {label && <span className={styles.label}>{label}</span>}

      <div className={clsx(styles.selectContainer, { [styles.selectContainerOpen]: isMenuOpen })}>
        <ReactSelect<SelectOption, boolean>
          autoFocus={autoFocus}
          classNamePrefix={classNamePrefix}
          isDisabled={isDisabled}
          isMulti={isMulti}
          isSearchable={isSearchable}
          isClearable={isSearchable}
          name={name}
          onMenuOpen={() => setIsMenuOpen(true)}
          onMenuClose={() => setIsMenuOpen(false)}
          onChange={handleChange}
          options={options}
          placeholder={placeholder}
          noOptionsMessage={noOptionsMessage}
          defaultValue={selectedValue}
          closeMenuOnSelect={!isMulti}
          hideSelectedOptions={false}
          styles={selectStyles}
          menuPosition='fixed'
          components={{
            DropdownIndicator: (props) => (
              <DropdownIndicator
                {...props}
                showClearIcon={isSearchable && isMenuOpen}
                onClear={() => {
                  onChange?.(null);
                }}
              />
            ),
            ValueContainer
          }}
        />
      </div>

      {errorMessage && err && (
        <p className={styles.errorMessage}>{errorMessage}</p>
      )}
    </label>
  );
}