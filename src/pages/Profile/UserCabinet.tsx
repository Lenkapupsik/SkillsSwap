import { useSelector } from 'react-redux';
import { ProfileEditForm } from '../../widgets/ProfileEditForm/ProfileEditForm';
import { ProfileMenu } from '../../widgets/ProfileMenu/ProfileMenu';
import styles from './UserCabinet.module.css';
import { getUserData } from '../../features/auth/authSlice';

export const UserCabinet = () => {
  const user = useSelector(getUserData);
  const genderOptions = [];
  const cityOptions = [];

  return (
    <section className={styles.container}>
      <div className={styles.menu}>
        <ProfileMenu />
      </div>
      <div className={styles.content}>
        <ProfileEditForm
          initialValues={user}
          genderOptions={genderOptions}
          cityOptions={cityOptions}
          onSave={() => {}}
        />
      </div>
    </section>
  );
};
