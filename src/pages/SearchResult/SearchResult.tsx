import { useSearchParams } from 'react-router-dom';
import styles from './SearchResult.module.css';
import { SearchResultInterface } from './SearchResultInterface';
import { useSelector } from 'react-redux';
import { getUsers } from '../../features/user/userSlice';
import { Filters } from '../Filters/Filters';

export const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const users = useSelector(getUsers);
  let result = [];

  if (searchParams.get('sort') === 'date') {
    result = users.sortedUsersbyCreatedAt;
  } else if (searchParams.get('sort') === 'like') {
    result = users.sortedUsersbyRating;
  }

  return (
    <section className={styles.container}>
      <Filters users={result} />
      <div className={styles.result_container}>
        <div className={styles.action_buttons}></div>
        <SearchResultInterface users={result} />
      </div>
    </section>
  );
};
