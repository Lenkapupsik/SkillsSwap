import { useNavigate, useParams } from 'react-router-dom';
import styles from './Skill.module.css';
import { Skill as SkillCard } from '../../features/skill/Skill';
import { UserCard } from '../../shared/ui/UserCard';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { routes } from '../../app/routes';
import { useSelector } from 'react-redux';
import {
  getUserById,
  getUsers,
  type usersState
} from '../../features/user/userSlice';

export const SkillPage = () => {
  const navigate = useNavigate();
  const params = useParams<{ userId: string }>();
  const userId = Number(params.userId);
  const author = useSelector((state: usersState) =>
    getUserById({ users: state }, userId)
  );
  const similarUsers = useSelector(getUsers).users;

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        <section className={styles.skillSection}>
          <UserCard user={author} variant='detailed' />
          <SkillCard
            skill={author.skill}
            likeValue={author.likes.length > 0 ? author.likes.length : null}
            onClick={() => navigate(routes.swapRequest)}
          />
        </section>
        <CardCatalog
          title='Похожие предложения'
          users={similarUsers}
          direction='horizontal'
          isInfinite={true}
          initialItemCount={4}
          onDetails={(id) => navigate(`/skill/${id}`)}
        />
      </div>
    </div>
  );
};

export default SkillPage;
