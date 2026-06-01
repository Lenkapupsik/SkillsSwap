import { useSelector } from 'react-redux';
import styles from './MainCatalog.module.css';
import {
  getSortedByCreatedAt,
  getSortedByLike,
  getUsers
} from '../../features/user/userSlice';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { Button } from '../../shared/ui/Button/Button';
import { useNavigate } from 'react-router-dom';
import { FiltersPanel, useFilters } from '../../widgets/FiltersPanel';
import { getTowns } from '../../features/user/townSlice';
import { getCategories } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { Preloader } from '../../shared/ui/Preloader/Preloader';

export const MainCatalog = () => {
  const like = useSelector(getSortedByLike);
  const createdAt = useSelector(getSortedByCreatedAt);
  const otherCatalog = useSelector(getUsers).users;
  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getCategories).categories;
  const subcategories = useSelector(getSubCategories).subCategories;
  const users = useSelector(getUsers);
  const navigate = useNavigate();

  const {
    filters,
    setSkillType,
    setGender,
    toggleCity,
    toggleCategory,
    toggleSubcategory,
    resetFilters
  } = useFilters(users.users);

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
        {users.isSortedByRatingLoading ? (
          <Preloader />
        ) : (
          <CardCatalog
            title='Популярное'
            direction='horizontal'
            users={like}
            isInfinite={false}
            onDetails={(id) => {
              navigate(`/skill/${id}`);
            }}
          >
            <Button
              type='button'
              variant='tertiary'
              onClick={() => navigate(`/search?sort=like`)}
            >
              Смотреть все
            </Button>
          </CardCatalog>
        )}
        {users.isSortedByCreatedAtLoading ? (
          <Preloader />
        ) : (
          <CardCatalog
            title='Новое'
            direction='horizontal'
            users={createdAt}
            isInfinite={false}
            onDetails={(id) => {
              navigate(`/skill/${id}`);
            }}
          >
            <Button
              type='button'
              variant='tertiary'
              onClick={() => navigate(`/search?sort=date`)}
            >
              Смотреть все
            </Button>
          </CardCatalog>
        )}
        {users.isAllUsersLoading ? (
          <Preloader />
        ) : (
          <CardCatalog
            title='Рекомендуем'
            direction='vertical'
            users={otherCatalog}
            isInfinite={true}
            onDetails={(id) => {
              navigate(`/skill/${id}`);
            }}
          />
        )}
      </div>
    </section>
  );
};
