import { useNavigate } from 'react-router-dom';
import styles from './Skill.module.css';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';
import { Skill as SkillCard } from '../../features/skill/Skill';
import { UserCard } from '../../shared/ui/UserCard';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import type { TUser, TSkill } from '../../shared/lib/types';
import { routes } from '../../app/routes';

type SkillPageProps = {
  skill: TSkill;
  author: TUser;
  similarUsers: TUser[];
};

export const SkillPage = ({ skill, author, similarUsers }: SkillPageProps) => {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <section className={styles.skillSection}>
          <UserCard user={author} variant='detailed' />
          <SkillCard
            skill={skill}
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
      </main>
      <Footer />
    </div>
  );
};

export default SkillPage;
