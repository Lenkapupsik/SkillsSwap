import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from '../../app/store'; // ✅ типизированный dispatch

import { filterUsers, getFilteredUsers, getIsFilteredLoading, getUsers } from '../../features/user/userSlice';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { useFilters } from '../../widgets/FiltersPanel';
import { Filters } from '../Filters/Filters';
import { SearchResultInterface } from './SearchResultInterface';

import styles from './SearchResult.module.css';

export const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const allUsers = useSelector(getUsers).users;
  const { filters } = useFilters(allUsers);               // только состояние фильтров
  const filteredUsersFromStore = useSelector(getFilteredUsers) ?? [];
  const isFilteredLoading = useSelector(getIsFilteredLoading);

  // Отправляем запрос фильтрации при изменении фильтров
  useEffect(() => {
    dispatch(filterUsers({
      gender: filters.gender,
      cityIds: filters.cityIds,
      skillType: filters.skillType,
      categoryIds: filters.categoryIds,
      subcategoryIds: filters.subcategoryIds
    }));
  }, [filters, dispatch]);

  let result = filteredUsersFromStore;

  const sortParam = searchParams.get('sort');
  if (sortParam === 'date') {
    result = [...filteredUsersFromStore].sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else if (sortParam === 'like') {
    result = [...filteredUsersFromStore].sort((a, b) =>
      (b.likes?.length || 0) - (a.likes?.length || 0)
    );
  }

  return (
    <section className={styles.container}>
      <Filters users={result} />
      <div className={styles.result_container}>
        <div className={styles.action_buttons}></div>
        {isFilteredLoading ? (
          <Preloader />
        ) : (
          <SearchResultInterface users={result} />
        )}
      </div>
    </section>
  );
};
