import { useRef } from 'react';
import { Input } from '../../shared/ui/Input/Input';
import { DatePickerWithSVG } from '../../shared/ui/DatePicker/DatePicker';
import { Select} from '../../shared/ui/Select/Select';
import { Button } from '../../shared/ui/Button/Button';
import styles from './UserCreationForm.module.css';
import type { TCategory, TSubcategory, TTown } from '../../shared/lib/types';
import type { ChangeEvent } from 'react';

export interface UserCreationFormProps {
  name: string;
  birthDate: Date | null;
  gender: string | null;
  city: string | null;
  selectedCategoryIds: string[];
  selectedSubcategoryIds: string[];
  onNameChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBirthDateChange: (date: Date | null) => void;
  onGenderChange: (value: string | null) => void;
  onCityChange: (value: string | null) => void;
  onCategoriesChange: (values: string[]) => void;
  onSubcategoriesChange: (values: string[]) => void;
  categories: TCategory[];
  subcategories: TSubcategory[];
  towns: TTown[];
  nameStatus?: 'default' | 'error' | 'success';
  nameMessage?: string;
  birthDateError?: string;
  genderError?: string;
  cityError?: string;
  categoriesError?: string;
  subcategoriesError?: string;
  onBack?: () => void;
  onContinue?: () => void;
  avatarSrc?: string;
  onAvatarChange?: (file: File) => void;
}

export function UserCreationForm({
  name,
  birthDate,
  gender,
  city,
  selectedCategoryIds,
  selectedSubcategoryIds,
  onNameChange,
  onBirthDateChange,
  onGenderChange,
  onCityChange,
  onCategoriesChange,
  onSubcategoriesChange,
  categories,
  subcategories,
  towns,
  nameStatus,
  nameMessage,
  birthDateError,
  genderError,
  cityError,
  categoriesError,
  subcategoriesError,
  onBack,
  onContinue,
  avatarSrc,
  onAvatarChange,
}: UserCreationFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && onAvatarChange) {
      onAvatarChange(file);
    }
    event.target.value = '';
  };

  const genderOptions = [
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' },
  ];

  const cityOptions = towns.map(town => ({
    value: town.id,
    label: town.name,
  }));

  const categoryOptions = categories.map(cat => ({
    value: cat.id,
    label: cat.label,
  }));

  const subcategoryOptions = subcategories.map(sub => ({
    value: sub.id,
    label: sub.name,
  }));

  const handleCategoriesChange = (value: string[]) => {
    onCategoriesChange(Array.isArray(value) ? value : []);
  };

  const handleSubcategoriesChange = (value: string[]) => {
    onSubcategoriesChange(Array.isArray(value) ? value : []);
  };

  return (
    <section className={styles.container}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      <div className={styles.avatarWrapper}>
        {avatarSrc ? (
          <img
            src={avatarSrc}
            alt="Аватар"
            className={styles.avatarImage}
            onClick={handleAvatarClick}
          />
        ) : (
          <button
            type="button"
            className={styles.avatarPlaceholder}
            onClick={handleAvatarClick}
            aria-label="Загрузить фото"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="72"
              height="72"
              viewBox="0 0 72 72"
              fill="none"
            >
              <path
                d="M53.946 56.1741C51.8494 53.3991 49.1373 51.1486 46.0232 49.5999C42.9091 48.0511 39.478 47.2464 36 47.2491C32.522 47.2464 29.0909 48.0511 25.9767 49.5999C22.8626 51.1486 20.1505 53.3991 18.054 56.1741M53.946 56.1741C58.0365 52.5357 60.9243 47.7398 62.2265 42.4224C63.5287 37.105 63.1838 31.5174 61.2374 26.4005C59.291 21.2837 55.8351 16.8794 51.3282 13.7718C46.8212 10.6642 41.476 9 36.0015 9C30.527 9 25.1818 10.6642 20.6748 13.7718C16.1678 16.8794 12.712 21.2837 10.7656 26.4005C8.81919 31.5174 8.47422 37.105 9.77643 42.4224C11.0786 47.7398 13.9635 52.5357 18.054 56.1741M53.946 56.1741C49.0074 60.5777 42.6166 63.0074 36 62.9991C29.3823 63.0081 22.9933 60.5784 18.054 56.1741M45 29.2491C45 31.6361 44.0518 33.9253 42.3639 35.6131C40.6761 37.3009 38.3869 38.2491 36 38.2491C33.613 38.2491 31.3238 37.3009 29.636 35.6131C27.9482 33.9253 27 31.6361 27 29.2491C27 26.8622 27.9482 24.573 29.636 22.8852C31.3238 21.1973 33.613 20.2491 36 20.2491C38.3869 20.2491 40.6761 21.1973 42.3639 22.8852C44.0518 24.573 45 26.8622 45 29.2491Z"
                stroke="#253017"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="48" y="48" width="16" height="16" rx="8" fill="#ABD27A" />
              <path
                d="M60 56.5H52C51.7267 56.5 51.5 56.2733 51.5 56C51.5 55.7267 51.7267 55.5 52 55.5H60C60.2733 55.5 60.5 55.7267 60.5 56C60.5 56.2733 60.2733 56.5 60 56.5Z"
                fill="white"
              />
              <path
                d="M56 60.5C55.7267 60.5 55.5 60.2733 55.5 60V52C55.5 51.7267 55.7267 51.5 56 51.5C56.2733 51.5 56.5 51.7267 56.5 52V60C56.5 60.2733 56.2733 60.5 56 60.5Z"
                fill="white"
              />
            </svg>
          </button>
        )}
      </div>

      <div className={styles.fields}>
        <Input
          label="Имя"
          placeholder="Введите ваше имя"
          value={name}
          onChange={onNameChange}
          status={nameStatus}
          message={nameMessage}
        />

        <div className={`${styles.row} ${styles.dateGenderRow}`}>
          <DatePickerWithSVG
            label="Дата рождения"
            selected={birthDate}
            onChange={onBirthDateChange}
            errorMessage={birthDateError}
          />
          <Select
            label="Пол"
            placeholder="Не указан"
            options={genderOptions}
            value={gender}
            onChange={onGenderChange}
            errorMessage={genderError}
          />
        </div>

        <Select
          label="Город"
          placeholder="Не указан"
          options={cityOptions}
          value={city}
          onChange={onCityChange}
          isSearchable
          errorMessage={cityError}
        />

        <Select
          label="Категория навыка, которому хотите научиться"
          placeholder="Выберите категорию"
          options={categoryOptions}
          value={selectedCategoryIds}
          onChange={handleCategoriesChange}
          isMulti={true}
          errorMessage={categoriesError}
        />

        <Select
          label="Подкатегория навыка, которому хотите научиться"
          placeholder="Выберите подкатегорию"
          options={subcategoryOptions}
          value={selectedSubcategoryIds}
          onChange={handleSubcategoriesChange}
          isMulti={true}
          errorMessage={subcategoriesError}
        />
      </div>

      <div className={styles.actions}>
        {onBack && (
          <Button variant="secondary" onClick={onBack} className={styles.button}>
            Назад
          </Button>
        )}
        {onContinue && (
          <Button variant="primary" onClick={onContinue} className={styles.button}>
            Продолжить
          </Button>
        )}
      </div>
    </section>
  );
}