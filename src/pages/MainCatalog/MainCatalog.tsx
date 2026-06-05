import {
  getSortedByCreatedAt,
  getSortedByCreatedAtStatus,
  getSortedByLike,
  getSortedByLikeStatus,
  getUsersStatus,
  selectAllUsers
} from '../../features/user/userSlice';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../shared/ui/Button/Button';
import { Preloader } from '../../shared/ui/Preloader/Preloader';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';

import styles from './MainCatalog.module.css';

type MainCatalogProps = {
  onAllByLikes: () => void;
  onAllByDate: () => void;
};

export const MainCatalog = ({
  onAllByLikes,
  onAllByDate
}: MainCatalogProps) => {
  const like = useSelector(getSortedByLike);
  const likeStatus = useSelector(getSortedByLikeStatus);
  const createdAt = useSelector(getSortedByCreatedAt);
  const createdAtStatus = useSelector(getSortedByCreatedAtStatus);
  const users = useSelector(selectAllUsers);
  const usersStatus = useSelector(getUsersStatus);
  const navigate = useNavigate();

  return (
    <section className={styles.container}>
      {likeStatus || createdAtStatus || usersStatus ? (
        <Preloader />
      ) : (
        <div>
          <CardCatalog
            title='Популярное'
            direction='horizontal'
            users={like}
            isInfinite={false}
            onDetails={(id) => navigate(`/skill/${id}`)}
          >
            <Button type='button' variant='tertiary' onClick={onAllByLikes}>
              Смотреть все
            </Button>
          </CardCatalog>

          <CardCatalog
            title='Новое'
            direction='horizontal'
            users={createdAt}
            isInfinite={false}
            onDetails={(id) => navigate(`/skill/${id}`)}
          >
            <Button type='button' variant='tertiary' onClick={onAllByDate}>
              Смотреть все
            </Button>
          </CardCatalog>

          <CardCatalog
            title='Рекомендуем'
            direction='vertical'
            users={users}
            isInfinite={true}
            onDetails={(id) => navigate(`/skill/${id}`)}
          />
        </div>
      )}
    </section>
  );
};
