import { useEffect } from 'react';
import { ProfileEditForm } from '../../widgets/ProfileEditForm/ProfileEditForm';
import { ProfileMenu } from '../../widgets/ProfileMenu/ProfileMenu';
import styles from './UserCabinet.module.css';
import { getCurrentUser, updateUser } from '../../features/auth/authSlice';
import { fetchTowns, getTowns } from '../../features/user/townSlice';
import { useDispatch, useSelector } from '../../app/store';

export const UserCabinet = () => {
  const dispatch = useDispatch();

  const user = useSelector(getCurrentUser);
  const { towns } = useSelector(getTowns);

  useEffect(() => {
    if (!towns.length) {
      dispatch(fetchTowns());
    }
  }, [dispatch, towns.length]);

  const genderOptions = [
    { value: 'Мужской', label: 'Мужской' },
    { value: 'Женский', label: 'Женский' }
  ];

  if (!user) {
    return null;
  }

  return (
    <section className={styles.container}>
      <div className={styles.container_content}>
        <div className={styles.menu}>
          <ProfileMenu />
        </div>
        <div className={styles.content}>
          <ProfileEditForm
            initialValues={user}
            genderOptions={genderOptions}
            cityOptions={towns}
            onSave={(updatedData) => {
              dispatch(updateUser(updatedData));
            }}
          />
        </div>
      </div>
    </section>
  );
};
