import { useSelector } from 'react-redux';

import {
  getFilteredUsers,
  getIsFilteredLoading
} from '../../features/user/userSlice';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { SearchResultInterface } from './SearchResultInterface';

import styles from './SearchResult.module.css';

type SearchResultProps = {
  sort?: 'date' | 'like';
};

export const SearchResult = ({ sort }: SearchResultProps) => {
  const filteredUsersFromStore = useSelector(getFilteredUsers);
  const isFilteredLoading = useSelector(getIsFilteredLoading);

  let result = filteredUsersFromStore;

  if (sort && sort === 'date') {
    result = [...filteredUsersFromStore].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } else if (sort && sort === 'like') {
    result = [...filteredUsersFromStore].sort(
      (a, b) => (b.likes?.length || 0) - (a.likes?.length || 0)
    );
  }

  return (
    <div className={styles.result_container}>
      {isFilteredLoading ? (
        <Preloader />
      ) : (
        <>
          <div className={styles.action_buttons}></div>
          <SearchResultInterface users={result} />
        </>
      )}
    </div>
  );
};
