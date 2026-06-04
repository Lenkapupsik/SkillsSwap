import { useSearchParams } from 'react-router-dom';
import styles from './SearchResult.module.css';
import { SearchResultInterface } from './SearchResultInterface';
import { useSelector } from 'react-redux';
import {
  getSortedByCreatedAt,
  getSortedByLike
} from '../../features/user/userSlice';
import { Filters } from '../Filters/Filters';

export const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const usersByDate = useSelector(getSortedByCreatedAt);
  const usersByLike = useSelector(getSortedByLike);
  let result = [];

  if (searchParams.get('sort') === 'date') {
    result = usersByDate;
  } else if (searchParams.get('sort') === 'like') {
    result = usersByLike;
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
