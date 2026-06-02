import { useState, useRef, type ChangeEvent } from 'react';
import { Avatar } from '../../shared/ui/Avatar/Avatar';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { Select } from '../../shared/ui/Select/Select';
import DatePicker from '../../shared/ui/DatePicker/DatePicker';
import type { TTown, TUser } from '../../shared/lib/types'; // ← путь к твоим типам
import styles from './ProfileEditForm.module.css';
import { Edit } from '../../shared/assets/icons';

export interface SelectOption {
  value: string;
  label: string;
}

interface ProfileEditFormProps {
  initialValues: TUser;
  genderOptions: SelectOption[];
  cityOptions: TTown[];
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

  const handleChange = (
    field: keyof TUser,
    value: Partial<TUser[keyof TUser]>
  ) => {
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

  const handleSubmit = (e: React.SyntheticEvent) => {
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
            rightIcon={<Edit />}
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
            rightIcon={<Edit />}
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
            options={cityOptions.map((town) => ({
              value: town.id,
              label: town.name
            }))}
            value={formData.town?.id ?? null}
            onChange={(selected) =>
              handleChange(
                'town',
                cityOptions.find((town) => town.id === selected)
              )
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
            <div className={styles.textareaIcon}>
              <Edit />
            </div>
          </div>
        </div>

        {/* Сохранить */}
        <div className={styles.buttonWrapper}>
          <Button
            variant='primary'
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
          <Avatar
            src={formData.avatar}
            size='xlarge'
            alt={formData.name}
            onClick={handleUploadClick}
          />
          <input
            type='file'
            ref={fileInputRef}
            onChange={handleAvatarChange}
            accept='image/*'
            style={{ display: 'none' }}
          />
        </div>
      </div>
    </form>
  );
}
