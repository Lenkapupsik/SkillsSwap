import { useState, useEffect, useRef, type ChangeEvent } from 'react';
import { Avatar } from '../../shared/ui/Avatar/Avatar';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { Select } from '../../shared/ui/Select/Select'; 
import DatePicker from '../../shared/ui/DatePicker/DatePicker';
import styles from './ProfileEditForm.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface ProfileFormData {
  email: string;
  name: string;
  birthDate: Date | null;
  gender: string | null; 
  city: string | null;   
  bio: string;
  avatarSrc: string;
}

interface ProfileEditFormProps {
  initialValues: ProfileFormData;
  genderOptions: SelectOption[];
  cityOptions: SelectOption[];
  onSave: (updatedData: ProfileFormData) => void;
}

export function ProfileEditForm({
  initialValues,
  genderOptions,
  cityOptions,
  onSave
}: ProfileEditFormProps) {
  const [formData, setFormData] = useState<ProfileFormData>(initialValues);
  
  // Реф для скрытого инпута выбора файла
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const handleChange = (field: keyof ProfileFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Обработчик загрузки новой аватарки
  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const file = files[0];
   
      const localImageUrl = URL.createObjectURL(file);
      handleChange('avatarSrc', localImageUrl);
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
            label="Почта"
            value={formData.email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('email', e.target.value)}
            type="email"
            rightIcon={<img src="/db/icons/pencil.svg" alt="edit" />}
          />
          <button type="button" className={styles.changePasswordLink}>
            Изменить пароль
          </button>
        </div>

        {/* Имя */}
        <div className={styles.fieldWrapper}>
          <Input
            label="Имя"
            value={formData.name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange('name', e.target.value)}
            rightIcon={<img src="/db/icons/pencil.svg" alt="edit" />}
          />
        </div>

        {/* Дата рождения и Пол */}
        <div className={styles.rowFields}>
          <div className={styles.datePickerContainer}>
            <DatePicker
              label="Дата рождения"
              selected={formData.birthDate}
              onChange={(date: Date) => handleChange('birthDate', date)}
            />
          </div>
          
          <div className={styles.selectContainer}>
            <label className={styles.fieldLabel}>Пол</label>
            <Select
              options={genderOptions}
              value={formData.gender}
              onChange={(selected) => handleChange('gender', selected)}
              placeholder="Выбрать"
            />
          </div>
        </div>

        {/* Город */}
        <div className={styles.fieldWrapper}>
          <label className={styles.fieldLabel}>Город</label>
          <Select
            options={cityOptions}
            value={formData.city}
            onChange={(selected) => handleChange('city', selected)}
            placeholder="Выбрать"
          />
        </div>

        {/* О себе */}
        <div className={styles.fieldWrapper}>
          <label className={styles.fieldLabel}>
            О себе
          </label>
          <div className={styles.textareaWithIcon}>
            <textarea
              className={styles.textarea}
              value={formData.bio}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleChange('bio', e.target.value)}
              rows={4}
            />
            <img src="/db/icons/pencil.svg" className={styles.textareaIcon} alt="edit" />
          </div>
        </div>

        {/* Кнопка Сохранить*/}
        <div className={styles.buttonWrapper}>
          <Button variant="primary" type="submit" className={styles.submitButton}>
            Сохранить
          </Button>
        </div>
      </div>

      {/* Правая колонка: Аватар с возможностью изменения */}
      <div className={styles.rightColumn}>
        <div className={styles.avatarWrapper}>
          <Avatar
            src={formData.avatarSrc}
            size="xlarge"
            alt={formData.name}
          />

          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleAvatarChange}
            accept="image/*"
            style={{ display: 'none' }}
          />
          <button 
            type="button" 
            className={styles.uploadAvatarBtn}
            onClick={handleUploadClick}
            aria-label="Изменить фото"
          >
            <img src="/db/icons/gallery.svg" alt="Загрузить фото" />
          </button>
        </div>
      </div>
    </form>
  );
}