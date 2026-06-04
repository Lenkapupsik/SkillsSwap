import { useSelector } from 'react-redux';
import styles from './MainCatalog.module.css';
import {
  getSortedByCreatedAt,
  getSortedByCreatedAtStatus,
  getSortedByLike,
  getSortedByLikeStatus,
  getUsersStatus,
  selectAllUsers
} from '../../features/user/userSlice';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { Button } from '../../shared/ui/Button/Button';
import { useNavigate } from 'react-router-dom';
import { FiltersPanel, useFilters } from '../../widgets/FiltersPanel';
import { getTowns } from '../../features/user/townSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { getAllCategoriesSelector } from '../../features/skill/categoriesSlice';

export const MainCatalog = () => {
  const like = useSelector(getSortedByLike);
  const likeStatus = useSelector(getSortedByLikeStatus);
  const createdAt = useSelector(getSortedByCreatedAt);
  const createdAtStatus = useSelector(getSortedByCreatedAtStatus);
  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getAllCategoriesSelector);
  const subcategories = useSelector(getSubCategories).subCategories;
  const users = useSelector(selectAllUsers);
  const usersStatus = useSelector(getUsersStatus);
  const navigate = useNavigate();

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
      {likeStatus || createdAtStatus || usersStatus ? (
        <Preloader />
      ) : (
        <div>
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

          <CardCatalog
            title='Рекомендуем'
            direction='vertical'
            users={users}
            isInfinite={true}
            onDetails={(id) => {
              navigate(`/skill/${id}`);
            }}
          />
        </div>
      )}
    </section>
  );
};
