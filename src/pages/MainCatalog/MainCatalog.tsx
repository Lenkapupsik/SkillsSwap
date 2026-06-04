import {
  getSortedByCreatedAt,
  getSortedByLike,
  getUsers
} from '../../features/user/userSlice';
import { useSelector } from 'react-redux';
import { Button } from '../../shared/ui/Button/Button';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';

import styles from './MainCatalog.module.css';
import { useNavigate } from 'react-router-dom';
import { SearchResult } from '../SearchResult/SearchResult';

export const MainCatalog = () => {
  const like = useSelector(getSortedByLike);
  const createdAt = useSelector(getSortedByCreatedAt);
  const users = useSelector(getUsers);
  const navigate = useNavigate();

  const onByDateClick = () => {
    return (<SearchResult sort='date' />);
  };

  const onByLikeClick = () => {
    return (<SearchResult sort='like' />);
  };

  return (
    <section className={styles.container}>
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
            <Button type='button' variant='tertiary' onClick={onByLikeClick}>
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
            <Button type='button' variant='tertiary' onClick={onByDateClick}>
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
            users={users.users}
            isInfinite={true}
            onDetails={(id) => <SearchResult sort='like' />}
          />
        )}
      </div>
    </section>
  );
};
