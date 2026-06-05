import { CommonForm } from '../../widgets/CommonForm/CommonForm';
import { SkillRegistrationForm } from '../../widgets/SkillRegistrationForm/SkillRegistrationForm';
import image from '../../shared/assets/images/school-board.png';
import { useSelector } from 'react-redux';
import { getAllCategoriesSelector } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { useDispatch } from '../../app/store';
import { setFormValue } from '../../features/skill/newSkillSlice';
import { useState } from 'react';

export const SkillCreation = () => {
  const categories = useSelector(getAllCategoriesSelector);
  const subcategories = useSelector(getSubCategories).subCategories;
  const [subcategoriesFilter, setSubcategoriesFilter] = useState(subcategories);
  const dispatch = useDispatch();

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setFormValue({ field: ['skill']['name'], value: e.target.value }));
  };

  const handleCategoryChange = (e: string) => {
    setSubcategoriesFilter(
      subcategories.filter((subcategory) => subcategory.category.id === e)
    );
  };

  const handleSubCategoryChange = (e: string) => {
    dispatch(
      setFormValue({
        field: ['skill']['subCategory'],
        value: subcategories.filter(
          (subcategory) => subcategory.category.id === e
        )
      })
    );
  };

  const handleDescriptionInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(
      setFormValue({ field: ['skill']['description'], value: e.target.value })
    );
  };

  const handleFilesDrop = (files: File[]) => {
    const urls = [];
    files.forEach((file) => {
      urls.push(URL.createObjectURL(file));
      dispatch(setFormValue({ field: ['skill']['images'], value: urls }));
    });
  };
  return (
    <CommonForm
      title='Укажите, чем вы готовы поделиться'
      description='Так другие люди смогут увидеть ваши предложения и предложить вам обмен!'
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
        skillName=''
        category=''
        subCategory=''
        description=''
        nameStatus='error'
        descriptionStatus='error'
        nameMessage=''
        descriptionMessage=''
        categoryError=''
        subCategoryError=''
      />
    </CommonForm>
  );
};
