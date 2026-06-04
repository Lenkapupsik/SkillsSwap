import { useLocation, useNavigate, useParams } from 'react-router-dom';
import styles from './Skill.module.css';
import { Skill as SkillCard } from '../../features/skill/Skill';
import { UserCard } from '../../shared/ui/UserCard';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { useSelector } from 'react-redux';
import { getUsers } from '../../features/user/userSlice';

export const SkillPage = () => {
  const navigate = useNavigate();
  const params = useParams<{ userId: string }>();
  const author = useSelector(getUsers).users.find(
    (user) => user.id === params.userId
  );
  const similarUsers = useSelector(getUsers).users;
  const location = useLocation();

  return (
    <div className={styles.page}>
      <div className={styles.main}>
        <section className={styles.skillSection}>
          <UserCard user={author} variant='detailed' />
          <SkillCard
            skill={author.skill}
            likeValue={author.likes.length > 0 ? author.likes.length : null}
            onClick={() =>
              navigate(`/skill/${author.id}/change`, {
                state: { background: location, from: location }
              })
            }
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
