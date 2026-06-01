import { useSelector } from 'react-redux';
import styles from './SearchResult.module.css';
import { getUsers } from '../../features/user/userSlice';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { Button } from '../../shared/ui/Button/Button';
import { FiltersPanel, useFilters } from '../../widgets/FiltersPanel';
import { getTowns } from '../../features/user/townSlice';
import { getCategories } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sort } from '../../shared/assets/icons';

export const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getCategories).categories;
  const subcategories = useSelector(getSubCategories).subCategories;
  const users = useSelector(getUsers);
  const navigate = useNavigate();

  let result = [];
  console.log(searchParams.get('sort'));

  if (searchParams.get('sort') === 'date') {
    result = users.sortedUsersbyCreatedAt;
  } else if (searchParams.get('sort') === 'like') {
    result = users.sortedUsersbyRating;
  }

  const {
    filters,
    setSkillType,
    setGender,
    toggleCity,
    toggleCategory,
    toggleSubcategory,
    resetFilters
  } = useFilters(result);

  return (
    <section className={styles.container}>
      <div className={styles.filters}>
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
      </div>
      <div>
        <CardCatalog
          title={`Подходящие предложения: ${result.length > 0 ? result.length : 0}`}
          direction='vertical'
          users={result}
          isInfinite={true}
          initialItemCount={9}
          onDetails={(id) => {
            navigate(`/skill/${id}`);
          }}
        >
          <Button type='button' variant='tertiary' >
            <Sort /> Сначала новые
          </Button>
        </CardCatalog>
      </div>
    </section>
  );
};
