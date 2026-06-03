import { useSelector } from 'react-redux';
import { CardCatalog } from '../../widgets/CardCatalog/CardCatalog';
import { ProfileMenu } from '../../widgets/ProfileMenu/ProfileMenu';
import styles from './Favorite.module.css';
import { getUserData } from '../../features/auth/authSlice';
import { getUsers } from '../../features/user/userSlice';
import { useNavigate } from 'react-router-dom';

export const Favorite = () => {
  const users = useSelector(getUsers);
  const currentUser = useSelector(getUserData);
  const favoriteUsers = users.users.filter((user) => {
    if (currentUser.favoriteByYou.includes(user.id)) {
      return user;
    }
  });
  const navigate = useNavigate();

  return (
    <section className={styles.container}>
      <div className={styles.container_content}>
        <div className={styles.menu}>
          <ProfileMenu />
        </div>
        <div className={styles.content}>
          <CardCatalog
            users={favoriteUsers}
            onDetails={(id) => {
              navigate(`/skill/${id}`);
            }}
          />
        </div>
      </div>
    </section>
  );
};
