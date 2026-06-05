import { useSelector } from 'react-redux';
import {
  getFilteredUsers,
  getFilteredUsersSort,
  getIsFilteredLoading,
  getSearchValue
} from '../../features/user/userSlice';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { SearchResultInterface } from './SearchResultInterface';

import styles from './SearchResult.module.css';

const getDateTime = (date: string | Date) => {
  if (date instanceof Date) {
    return date.getTime();
  }

  if (typeof date === 'string') {
    const [day, month, year] = date.split('.');

    if (day && month && year) {
      return new Date(Number(year), Number(month) - 1, Number(day)).getTime();
    }

    return new Date(date).getTime();
  }

  return 0;
};

export const SearchResult = () => {
  const filteredUsersFromStore = useSelector(getFilteredUsers);
  const isFilteredLoading = useSelector(getIsFilteredLoading);
  const sort = useSelector(getFilteredUsersSort);
  const searchValue = useSelector(getSearchValue);

  let result = filteredUsersFromStore;

  if (sort && sort === 'date') {
    result = [...filteredUsersFromStore].sort(
      (a, b) => getDateTime(b.createdAt) - getDateTime(a.createdAt)
    );
  } else if (sort && sort === 'like') {
    result = [...filteredUsersFromStore].sort(
      (a, b) => (b.likes?.length || 0) - (a.likes?.length || 0)
    );
  }

  const normalizedSearchValue = searchValue.trim().toLowerCase();

  if (normalizedSearchValue) {
    result = result.filter((user) => {
      const userName = user.name.toLowerCase();
      const skillName = user.skill.name.toLowerCase();
      const subcategories = user.subcategories
        .map((subcategory) => subcategory.name.toLowerCase())
        .join(' ');

      return (
        userName.includes(normalizedSearchValue) ||
        skillName.includes(normalizedSearchValue) ||
        subcategories.includes(normalizedSearchValue)
      );
    });
  }

  return isFilteredLoading ? (
    <Preloader />
  ) : (
    <div className={styles.result_container}>
      <div className={styles.action_buttons}></div>
      <SearchResultInterface users={result} />
    </div>
  );
};
