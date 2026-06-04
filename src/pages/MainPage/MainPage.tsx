import { useDispatch, useSelector } from 'react-redux';
import { FiltersPanel, useFilters } from '../../widgets/FiltersPanel';
import styles from './MainPage.module.css';
import {
  filterUsers,
  getFilteredUsers,
  getIsFilteredLoading,
  getUsers
} from '../../features/user/userSlice';
import { getTowns } from '../../features/user/townSlice';
import { getCategories } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { useEffect, useMemo } from 'react';
import type { AppDispatch } from '../../app/store';
import { MainCatalog } from '../MainCatalog/MainCatalog';
import { SearchResult } from '../SearchResult/SearchResult';
import { Preloader } from '../../shared/ui/Preloader/Preloader';

export const MainPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getCategories).categories;
  const subcategories = useSelector(getSubCategories).subCategories;
  const users = useSelector(getUsers);
  const isFilteredLoading = useSelector(getIsFilteredLoading);

  const rawFilteredUsers = useSelector(getFilteredUsers);
  const filteredUsers = useMemo(
    () => rawFilteredUsers ?? [],
    [rawFilteredUsers]
  );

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
    dispatch(
      filterUsers({
        gender: filters.gender,
        cityIds: filters.cityIds,
        skillType: filters.skillType,
        categoryIds: filters.categoryIds,
        subcategoryIds: filters.subcategoryIds
      })
    );
  }, [filters, dispatch]);

  return (
    <section className={styles.main_page}>
      <div className={styles.filters}>
        <FiltersPanel
          categories={categories}
          towns={towns}
          subcategories={subcategories}
          filters={filters}
          onSkillTypeChange={(value) => {
            setSkillType(value);
          }}
          onGenderChange={(value) => {
            setGender(value);
          }}
          onCityToggle={(cityId, checked) => {
            toggleCity(cityId, checked);
          }}
          onCategoryToggle={(categoryId, checked) => {
            toggleCategory(categoryId, checked);
          }}
          onSubcategoryToggle={(subcategoryId, categoryId, checked) => {
            toggleSubcategory(subcategoryId, categoryId, checked);
          }}
          onReset={resetFilters}
        />
      </div>
      <div className={styles.catalog}>
        {filteredUsers.length > 0 &&
        filteredUsers.length != users.users.length ? (
          isFilteredLoading ? (
            <Preloader />
          ) : (
            <SearchResult />
          )
        ) : (
          <MainCatalog />
        )}
      </div>
    </section>
  );
};
