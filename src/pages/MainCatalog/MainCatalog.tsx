import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { getCategories } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { getTowns } from '../../features/user/townSlice';
import {
  getSortedByCreatedAt,
  getSortedByLike,
  getUsers,
  filterUsers,
  getFilteredUsers,
  getIsFilteredLoading
} from '../../features/user/userSlice';
import { useSelector } from 'react-redux';
import { Button } from '../../shared/ui/Button/Button';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { FiltersPanel, useFilters } from '../../widgets/FiltersPanel';
import { useDispatch} from '../../app/store';;
import styles from './MainCatalog.module.css';

export const MainCatalog = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const like = useSelector(getSortedByLike);
  const createdAt = useSelector(getSortedByCreatedAt);
  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getCategories).categories;
  const subcategories = useSelector(getSubCategories).subCategories;
  const users = useSelector(getUsers);

  const rawFilteredUsers = useSelector(getFilteredUsers);
  const filteredUsers = useMemo(() => rawFilteredUsers ?? [], [rawFilteredUsers]);
  const isFilteredLoading = useSelector(getIsFilteredLoading);

  const {
    filters,
    setSkillType,
    setGender,
    toggleCity,
    toggleCategory,
    toggleSubcategory,
    resetFilters
  } = useFilters(users.users);

  useEffect(() => {
    dispatch(filterUsers({
      gender: filters.gender,
      cityIds: filters.cityIds,
      skillType: filters.skillType,
      categoryIds: filters.categoryIds,
      subcategoryIds: filters.subcategoryIds
    }));
  }, [filters, dispatch]);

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
            onDetails={(id) => navigate(`/skill/${id}`)}
          >
            <Button
              type='button'
              variant='tertiary'
              onClick={() => navigate('/search?sort=like')}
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
            onDetails={(id) => navigate(`/skill/${id}`)}
          >
            <Button
              type='button'
              variant='tertiary'
              onClick={() => navigate('/search?sort=date')}
            >
              Смотреть все
            </Button>
          </CardCatalog>
        )}

        {isFilteredLoading ? (
          <Preloader />
        ) : (
          <CardCatalog
            title='Рекомендуем'
            direction='vertical'
            users={filteredUsers}
            isInfinite={true}
            onDetails={(id) => navigate(`/skill/${id}`)}
          />
        )}
      </div>
    </section>
  );
};
