import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import { Avatar } from '../../shared/ui/Avatar/Avatar';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { Select } from '../../shared/ui/Select/Select';
import DatePicker from '../../shared/ui/DatePicker/DatePicker';
import type { TUser } from '../../shared/lib/types'; // ← путь к твоим типам
import styles from './ProfileEditForm.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

interface ProfileEditFormProps {
  initialValues: TUser;
  genderOptions: SelectOption[];
  cityOptions: SelectOption[];
  onSave: (updatedData: TUser) => void;
  emailError?: string; // проп для ошибки почты
  onEmailChange?: () => void;
}

export function ProfileEditForm({
  initialValues,
  genderOptions,
  cityOptions,
  onSave,
  emailError,
  onEmailChange
}: ProfileEditFormProps) {
  const [formData, setFormData] = useState<TUser>(initialValues);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const handleChange = (field: keyof TUser, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const localImageUrl = URL.createObjectURL(files[0]);
      handleChange('avatar', localImageUrl);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      <div className={styles.leftColumn}>
        {/* Почта */}
        <div className={styles.fieldWrapper}>
          <Input
            label='Почта'
            value={formData.email}
            onChange={(e) => {
              handleChange('email', e.target.value);
              onEmailChange?.();
            }}
            type='email'
            rightIcon={<img src='/db/icons/pencil.svg' alt='edit' />}
            status={emailError ? 'error' : 'default'}
            message={emailError}
          />
          <button type='button' className={styles.changePasswordLink}>
            Изменить пароль
          </button>
        </div>

        {/* Имя */}
        <div className={styles.fieldWrapper}>
          <Input
            label='Имя'
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            rightIcon={<img src='/db/icons/pencil.svg' alt='edit' />}
          />
        </div>

        {/* Дата рождения и Пол */}
        <div className={styles.rowFields}>
          <div className={styles.datePickerContainer}>
            <DatePicker
              label='Дата рождения'
              selected={formData.birthdate}
              onChange={(date: Date) => handleChange('birthdate', date)}
            />
          </div>

          <div className={styles.selectContainer}>
            <label className={styles.fieldLabel}>Пол</label>
            <Select
              options={genderOptions}
              value={formData.gender}
              onChange={(selected) => handleChange('gender', selected)}
              placeholder='Выбрать'
            />
          </div>
        </div>

        {/* Город */}
        <div className={styles.fieldWrapper}>
          <label className={styles.fieldLabel}>Город</label>
          <Select
            options={cityOptions}
            value={formData.town?.id ?? null}
            onChange={(selected) =>
              handleChange('town', {
                id: selected,
                name: cityOptions.find((o) => o.value === selected)?.label ?? ''
              })
            }
            placeholder='Выбрать'
          />
        </div>

        {/* О себе */}
        <div className={styles.fieldWrapper}>
          <label className={styles.fieldLabel}>О себе</label>
          <div className={styles.textareaWithIcon}>
            <textarea
              className={styles.textarea}
              value={formData.description} // ← было bio
              onChange={(e) => handleChange('description', e.target.value)}
              rows={4}
            />
            <img
              src='/db/icons/pencil.svg'
              className={styles.textareaIcon}
              alt='edit'
            />
          </div>
        </div>

        {/* Сохранить */}
        <div className={styles.buttonWrapper}>
          <Button
            variant='secondary'
            type='submit'
            className={styles.submitButton}
            disabled={!!emailError}
          >
            Сохранить
          </Button>
        </div>
      </div>

      {/* Аватар */}
      <div className={styles.rightColumn}>
        <div className={styles.avatarWrapper}>
          <Avatar src={formData.avatar} size='xlarge' alt={formData.name} />
          <input
            type='file'
            ref={fileInputRef}
            onChange={handleAvatarChange}
            accept='image/*'
            style={{ display: 'none' }}
          />
          <button
            type='button'
            className={styles.uploadAvatarBtn}
            onClick={handleUploadClick}
            aria-label='Изменить фото'
          >
            <img src='/db/icons/gallery.svg' alt='Загрузить фото' />
          </button>
        </div>
      </div>
    </form>
  );
}
