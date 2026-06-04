import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from '../../app/store';
import {
  setFormValue,
  getForm,
} from '../../features/skill/newSkillSlice';
import { UserCreationForm } from '../../widgets/UserCreationForm/UserCreationForm';
import { CommonForm } from '../../widgets/CommonForm/CommonForm';
import { HeaderInteface } from '../../widgets/HeaderInteface/HeaderInteface';
import { FooterInterface } from '../../widgets/FooterInterface/FooterInterface';
import userInfoImage from '../../shared/assets/images/user_info.png';
import routes from '../../app/routes';
import type { TCategory, TSubcategory, TTown } from '../../shared/lib/types';

import { getCategories } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { getTowns } from '../../features/user/townSlice';
import styles from './UserCreation.module.css';

const footerLinks = [
  { label: 'О проекте', to: routes.about },
  { label: 'Все навыки', to: routes.allSkills },
  { label: 'Контакты', disabled: true },
  { label: 'Блог', disabled: true },
  { label: 'Политика конфиденциальности', disabled: true },
  { label: 'Пользовательское соглашение', disabled: true },
];

export const UserCreation = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { categories } = useSelector(getCategories) as { categories: TCategory[] };
  const { subCategories } = useSelector(getSubCategories) as { subCategories: TSubcategory[] };
  const { towns } = useSelector(getTowns) as { towns: TTown[] };

  const { form } = useSelector(getForm);
  const {
    name,
    birthdate,
    gender,
    town,
    subcategories,
    avatar,
  } = form;

  const birthDate = birthdate ? new Date(birthdate) : null;
  const cityId = town?.id ?? null;
  const selectedSubcategoryIds = subcategories.map((s) => s.id);
  const selectedCategoryIds = [...new Set(subcategories.map((s) => s.category.id))];

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setFormValue({ field: 'name', value: e.target.value }));
  };

  const handleBirthDateChange = (date: Date | null) => {
    dispatch(setFormValue({ field: 'birthdate', value: date ? date.toISOString() : null }));
  };

  const handleGenderChange = (value: string | null) => {
    dispatch(setFormValue({ field: 'gender', value }));
  };

  const handleCityChange = (value: string | null) => {
    const selectedTown = value ? towns.find((t) => t.id === value) ?? null : null;
    dispatch(setFormValue({ field: 'town', value: selectedTown }));
  };

  const handleCategoriesChange = (newCategoryIds: string[]) => {
    const prevIds = selectedCategoryIds;
    const addedIds = newCategoryIds.filter(id => !prevIds.includes(id));
    const removedIds = prevIds.filter(id => !newCategoryIds.includes(id));

    let updatedSubs = [...subcategories];

    addedIds.forEach(catId => {
      const catSubs = subCategories.filter(s => s.category.id === catId);
      const toAdd = catSubs.filter(s => !updatedSubs.some(ex => ex.id === s.id));
      updatedSubs = [...updatedSubs, ...toAdd];
    });

    removedIds.forEach(catId => {
      const catSubIds = subCategories.filter(s => s.category.id === catId).map(s => s.id);
      updatedSubs = updatedSubs.filter(s => !catSubIds.includes(s.id));
    });

    dispatch(setFormValue({ field: 'subcategories', value: updatedSubs }));
  };

  const handleSubcategoriesChange = (newSubIds: string[]) => {
    const newSubcategories = subCategories.filter(s => newSubIds.includes(s.id));
    dispatch(setFormValue({ field: 'subcategories', value: newSubcategories }));
  };

  const handleAvatarChange = (file: File) => {
    const url = URL.createObjectURL(file);
    dispatch(setFormValue({ field: 'avatar', value: url }));
  };

  const handleBack = () => navigate(-1);
  const handleContinue = () => navigate(routes.creationComplete);

  const img = {
    src: userInfoImage,
    alt: 'Информация о пользователе',
  };

  return (
    <>
      <HeaderInteface
        variant="authPage"
        onCloseClick={() => navigate(routes.home)}
      />

      <main className={styles.main}>
        <CommonForm
          title="Расскажите о себе"
          description="Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена"
          img={img}
          totalSteps={3}
          currentStep={2}
        >
          <UserCreationForm
            name={name}
            birthDate={birthDate}
            gender={gender}
            city={cityId}
            selectedCategoryIds={selectedCategoryIds}
            selectedSubcategoryIds={selectedSubcategoryIds}
            onNameChange={handleNameChange}
            onBirthDateChange={handleBirthDateChange}
            onGenderChange={handleGenderChange}
            onCityChange={handleCityChange}
            onCategoriesChange={handleCategoriesChange}
            onSubcategoriesChange={handleSubcategoriesChange}
            categories={categories}
            subcategories={subCategories}
            towns={towns}
            avatarSrc={avatar}
            onAvatarChange={handleAvatarChange}
            onBack={handleBack}
            onContinue={handleContinue}
          />
        </CommonForm>
      </main>

      <FooterInterface footerLinks={footerLinks} />
    </>
  );
};

export default UserCreation;