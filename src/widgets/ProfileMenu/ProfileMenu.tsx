import { NavLink } from 'react-router-dom';
import styles from './ProfileMenu.module.css';
import routes from '../../app/routes';
import clsx from 'clsx';
import {
  Idea,
  Like,
  MessageText,
  Request,
  User
} from '../../shared/assets/icons';

export const ProfileMenu = () => {
  return (
    <div className={styles.container}>
      <NavLink
        to={'1'}
        className={clsx(
          ({ isActive }) => (isActive ? styles.active : ''),
          styles.link
        )}
      >
        <span className={styles.link_text}>
          <Request /> 
          <span>Заявки</span>
        </span>
      </NavLink>
      <NavLink
        to={'2'}
        className={clsx(
          ({ isActive }) => (isActive ? styles.active : ''),
          styles.link
        )}
      >
        <span className={styles.link_text}>
          <MessageText />
          <span>Мои обмены</span>
        </span>
      </NavLink>
      <NavLink
        to={routes.favorites}
        className={clsx(
          ({ isActive }) => (isActive ? styles.active : ''),
          styles.link
        )}
      >
        <span className={styles.link_text}>
          <Like />
          <span>Избранное</span>
        </span>
      </NavLink>
      <NavLink
        to={'3'}
        className={clsx(
          ({ isActive }) => (isActive ? styles.active : ''),
          styles.link
        )}
      >
        <span className={styles.link_text}>
          <Idea />
          <span>Мои навыки</span>
        </span>
      </NavLink>
      <NavLink
        to={routes.profile}
        className={clsx(
          ({ isActive }) => (isActive ? styles.active : ''),
          styles.link
        )}
      >
        <span className={styles.link_text}>
          <User />
          <span>Личные данные</span>
        </span>
      </NavLink>
    </div>
  );
};
