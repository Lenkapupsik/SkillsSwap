import { useDispatch, useSelector } from 'react-redux';
import { FiltersPanel, useFilters } from '../../widgets/FiltersPanel';
import styles from './MainPage.module.css';
import {
  filterUsers,
  getIsFilteredLoading,
  getUsers,
  setFilteredUsersSort,
  getSearchValue
} from '../../features/user/userSlice';
import { getTowns } from '../../features/user/townSlice';
import { getAllCategoriesSelector } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';
import { useEffect, useState } from 'react';
import type { AppDispatch } from '../../app/store';
import { MainCatalog } from '../MainCatalog/MainCatalog';
import { SearchResult } from '../SearchResult/SearchResult';
import { Preloader } from '../../shared/ui/Preloader/Preloader';

export const MainPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [isFiltering, setIsFiltering] = useState(false);
  const towns = useSelector(getTowns).towns;
  const categories = useSelector(getAllCategoriesSelector);
  const subcategories = useSelector(getSubCategories).subCategories;
  const users = useSelector(getUsers);
  const isFilteredLoading = useSelector(getIsFilteredLoading);
  const searchValue = useSelector(getSearchValue);

  const {
    filters,
    activeFiltersCount,
    setSkillType,
    setGender,
    toggleCity,
    toggleCategory,
    toggleSubcategory,
    resetFilters
  } = useFilters(users);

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

  const handleAllByDate = () => {
    dispatch(setFilteredUsersSort('date'));
    setIsFiltering(true);
  };

  const handleAllByLikes = () => {
    dispatch(setFilteredUsersSort('like'));
    setIsFiltering(true);
  };

  const shouldShowSearchResult =
    isFiltering || activeFiltersCount > 0 || searchValue.trim().length > 0;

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
            setIsFiltering(true);
          }}
          onGenderChange={(value) => {
            setGender(value);
            setIsFiltering(true);
          }}
          onCityToggle={(cityId, checked) => {
            toggleCity(cityId, checked);
            setIsFiltering(true);
          }}
          onCategoryToggle={(categoryId, checked) => {
            toggleCategory(categoryId, checked);
            setIsFiltering(true);
          }}
          onSubcategoryToggle={(subcategoryId, categoryId, checked) => {
            toggleSubcategory(subcategoryId, categoryId, checked);
            setIsFiltering(true);
          }}
          onReset={() => {
            resetFilters();
            setIsFiltering(false);
            dispatch(setFilteredUsersSort(null));
          }}
        />
      </div>
      <div className={styles.catalog}>
        {shouldShowSearchResult ? (
          isFilteredLoading ? (
            <Preloader />
          ) : (
            <SearchResult />
          )
        ) : (
          <MainCatalog
            onAllByDate={handleAllByDate}
            onAllByLikes={handleAllByLikes}
          />
        )}
      </div>
    </section>
  );
};
