import type { ChangeEvent } from 'react';
import { DragAndDrop } from '../../shared/ui/DragAndDrop/DragAndDrop';
import { Input, type InputStatus } from '../../shared/ui/Input/Input';
import { Select } from '../../shared/ui/Select/Select';
import styles from './SkillRegistrationForm.module.css';
import type { TCategory, TSubcategory } from '../../shared/lib/types';
import { Button } from '../../shared/ui/Button/Button';

type SkillRegistrationFormProps = {
  categories: TCategory[];
  subCategories: TSubcategory[];
  onNameInput: (event: ChangeEvent<HTMLInputElement, Element>) => void;
  onCategorySelect: (value: string) => void;
  onSubCategorySelect: (value: string) => void;
  onDescriptionInput: (event: ChangeEvent<HTMLInputElement, Element>) => void;
  onFilesDrop: (files: File[]) => void;
  skillName: string;
  category: string;
  subCategory: string;
  description: string;
  nameStatus?: InputStatus;
  descriptionStatus?: InputStatus;
  nameMessage?: string;
  descriptionMessage?: string;
  categoryError?: string;
  subCategoryError?: string;
};

export function SkillRegistrationForm({
  categories,
  subCategories,
  onNameInput,
  onCategorySelect,
  onSubCategorySelect,
  onDescriptionInput,
  onFilesDrop,
  skillName,
  category,
  subCategory,
  description,
  nameStatus,
  descriptionStatus,
  nameMessage,
  descriptionMessage,
  categoryError,
  subCategoryError
}: SkillRegistrationFormProps) {
  const categoriesOptions = categories.map((category) => ({
    value: category.name,
    label: category.label
  }));

  const subCategoriesOptions = subCategories.map((subCategory) => ({
    value: subCategory.id,
    label: subCategory.name
  }));

  return (
    <section className={styles.form_container}>
      <div className={styles.form_data}>
        <Input
          onChange={onNameInput}
          value={skillName}
          label='Название навыка'
          placeholder='Введите название вашего навыка'
          status={nameStatus}
          message={nameMessage}
        />
        <Select
          onChange={onCategorySelect}
          options={categoriesOptions}
          value={category}
          label='Категория навыка'
          placeholder='Выберите категорию навыка'
          className={styles.select}
          errorMessage={categoryError}
        />
        <Select
          onChange={onSubCategorySelect}
          options={subCategoriesOptions}
          value={subCategory}
          label='Подкатегория навыка'
          placeholder='Выберите подкатегорию навыка'
          className={styles.select}
          errorMessage={subCategoryError}
        />
        <Input
          onChange={onDescriptionInput}
          variant='textarea'
          value={description}
          label='Описание'
          placeholder='Коротко опишите, чему можете научить'
          className={styles.textarea_container}
          status={descriptionStatus}
          message={descriptionMessage}
        />
        <DragAndDrop onChange={onFilesDrop} />
      </div>
      <div className={styles.form_actions}>
        <Button type='button' variant='secondary' className={styles.button}>
          Назад
        </Button>
        <Button type='button' className={styles.button}>
          Продолжить
        </Button>
      </div>
    </section>
  );
}
