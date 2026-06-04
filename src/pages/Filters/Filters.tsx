import { useSelector } from 'react-redux';
import {
  FiltersPanel,
  useFilters,
  type TUser
} from '../../widgets/FiltersPanel';
import { getTowns } from '../../features/user/townSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { getAllCategoriesSelector } from '../../features/skill/categoriesSlice';

type FiltersProps = {
  users: TUser[];
};

export const Filters = ({ users }: FiltersProps) => {
  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getAllCategoriesSelector);
  const subcategories = useSelector(getSubCategories).subCategories;

  const {
    filters,
    setSkillType,
    setGender,
    toggleCity,
    toggleCategory,
    toggleSubcategory,
    resetFilters
  } = useFilters(users);

  return (
    <FiltersPanel
      categories={categories}
      towns={towns}
      subcategories={subcategories}
      filters={filters}
      onSkillTypeChange={setSkillType}
      onGenderChange={setGender}
      onCityToggle={toggleCity}
      onCategoryToggle={toggleCategory}
      onSubcategoryToggle={toggleSubcategory}
      onReset={resetFilters}
    />
  );
};
