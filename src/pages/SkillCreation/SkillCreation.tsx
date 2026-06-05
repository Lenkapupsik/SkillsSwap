import { CommonForm } from '../../widgets/CommonForm/CommonForm';
import { SkillRegistrationForm } from '../../widgets/SkillRegistrationForm/SkillRegistrationForm';
import image from '../../shared/assets/images/school-board.png';
import { useSelector } from 'react-redux';
import { getAllCategoriesSelector } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { useDispatch } from '../../app/store';
import { getForm, setFormValue } from '../../features/skill/newSkillSlice';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import routes from '../../app/routes';
import type { TNewSkill } from '../../shared/lib/types';

export const SkillCreation = () => {
  const categories = useSelector(getAllCategoriesSelector);
  const subcategories = useSelector(getSubCategories).subCategories;
  const [subcategoriesFilter, setSubcategoriesFilter] = useState(subcategories);
  const dispatch = useDispatch();
  const formData = useSelector(getForm);
  const [nameError, setNameError] = useState(false);
  const [descriptionError, setDescriptionError] = useState(false);
  const [categoryError, setCategoryError] = useState(false);
  const [subCategoryError, setSubCategoryError] = useState(false);
  const [newSkill, setNewSkill] = useState<TNewSkill>(
    formData.form.skill
      ? formData.form.skill
      : {
          name: '',
          description: '',
          subCategory: null,
          images: []
        }
  );
  const [category, setCategory] = useState(null);
  const navigate = useNavigate();

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewSkill((prev) => ({ ...prev, name: e.target.value }));
  };

  const handleCategoryChange = (e: string) => {
    setSubcategoriesFilter(
      subcategories.filter((subcategory) => subcategory.category.name === e)
    );
    setCategory(categories.find((category) => category.name === e));
  };

  const handleSubCategoryChange = (e: string) => {
    setNewSkill((prev) => ({
      ...prev,
      subCategory: {
        ...subcategories.find((subcategory) => subcategory.id === e)
      }
    }));
  };

  const handleDescriptionInput = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setNewSkill((prev) => ({ ...prev, description: e.target.value }));
  };

  const handleFilesDrop = (files: File[]) => {
    const urls = [];
    files.forEach((file) => {
      urls.push(URL.createObjectURL(file));
    });
    setNewSkill((prev) => ({ ...prev, images: urls }));
  };

  const handleSubmit = () => {
    if (newSkill.name.length < 5) {
      setNameError(true);
    }
    if (newSkill.description.length < 10) {
      setDescriptionError(true);
    }
    if (!newSkill.subCategory) {
      setSubCategoryError(true);
    }
    if (!category) {
      setCategoryError(true);
    }
    console.log(newSkill);
    dispatch(setFormValue({ field: 'skill', value: newSkill }));
    navigate(routes.skillPreviewAbsolute);
  };

  return (
    <CommonForm
      title='Укажите, чем вы готовы поделиться'
      description='Так другие люди смогут увидеть ваши предложения и предложить вам обмен!'
      img={{ src: image, alt: 'Изображение классной доски' }}
      totalSteps={3}
      currentStep={3}
    >
      <SkillRegistrationForm
        categories={categories}
        subCategories={subcategoriesFilter}
        onNameInput={handleNameChange}
        onCategorySelect={handleCategoryChange}
        onSubCategorySelect={handleSubCategoryChange}
        onDescriptionInput={handleDescriptionInput}
        onFilesDrop={handleFilesDrop}
        skillName={
          formData.form.skill?.name ? formData.form.skill.name : newSkill.name
        }
        category={
          formData.form.skill?.subCategory?.category?.name
            ? formData.form.skill.subCategory.category.name
            : category
        }
        subCategory={
          formData.form.skill?.subCategory?.id
            ? formData.form.skill.subCategory.id
            : newSkill.subCategory?.id
        }
        description={
          formData.form.skill?.description
            ? formData.form.skill.description
            : newSkill.description
        }
        nameStatus={nameError ? 'error' : 'default'}
        descriptionStatus={descriptionError ? 'error' : 'default'}
        nameMessage='Длина должна быть больше 5 символов'
        descriptionMessage='Длина должна быть больше 10 символов'
        categoryError={categoryError ? 'Выберите категорию' : ''}
        subCategoryError={subCategoryError ? 'Выберите подкатегорию' : ''}
        onSubmit={handleSubmit}
        onCancel={() => {
          dispatch(setFormValue({ field: 'skill', value: newSkill }));
          navigate(-1);
        }}
      />
    </CommonForm>
  );
};
