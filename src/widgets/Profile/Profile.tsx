import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import styles from './Profile.module.css';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../app/store';
import { logout } from '../../features/auth/authSlice';

const NotificationsIcon = () => (
  <svg
    width='19'
    height='20'
    viewBox='0 0 19 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M0.778958 12.243C0.587258 13.4976 1.44316 14.3679 2.49076 14.8017C6.50746 16.4667 12.0965 16.4667 16.1132 14.8017C17.1608 14.3679 18.0167 13.4967 17.825 12.243C17.708 11.4717 17.1257 10.83 16.6946 10.2027C16.1303 9.3711 16.0745 8.4648 16.0736 7.5C16.0745 3.7722 13.0433 0.75 9.30196 0.75C5.56066 0.75 2.52946 3.7722 2.52946 7.5C2.52946 8.4648 2.47366 9.372 1.90846 10.2027C1.47826 10.83 0.896858 11.4717 0.778958 12.243Z'
      stroke='#253017'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M5.70117 16.0508C6.11337 17.6033 7.56957 18.7508 9.30117 18.7508C11.0337 18.7508 12.4881 17.6033 12.9012 16.0508'
      stroke='#253017'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const NotificationsUnreadIcon = () => (
  <svg
    width='26'
    height='26'
    viewBox='-2 -4 28 28'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M0.778958 12.243C0.587258 13.4976 1.44316 14.3679 2.49076 14.8017C6.50746 16.4667 12.0965 16.4667 16.1132 14.8017C17.1608 14.3679 18.0167 13.4967 17.825 12.243C17.708 11.4717 17.1257 10.83 16.6946 10.2027C16.1303 9.3711 16.0745 8.4648 16.0736 7.5C16.0745 3.7722 13.0433 0.75 9.30196 0.75C5.56066 0.75 2.52946 3.7722 2.52946 7.5C2.52946 8.4648 2.47366 9.372 1.90846 10.2027C1.47826 10.83 0.896858 11.4717 0.778958 12.243Z'
      stroke='#253017'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M5.70117 16.0508C6.11337 17.6033 7.56957 18.7508 9.30117 18.7508C11.0337 18.7508 12.4881 17.6033 12.9012 16.0508'
      stroke='#253017'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <circle cx='18' cy='6' r='6' fill='#E0796E' />
  </svg>
);

const FavouritesIcon = () => (
  <svg
    width='20'
    height='18'
    viewBox='0 0 20 18'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M10 17.9535C9.71163 17.9535 9.43256 17.9163 9.2 17.8326C5.64651 16.614 0 12.2884 0 5.89767C0 2.64186 2.63256 0 5.86977 0C7.44186 0 8.91163 0.613954 10 1.71163C11.0884 0.613954 12.5581 0 14.1302 0C17.3674 0 20 2.65116 20 5.89767C20 12.2977 14.3535 16.614 10.8 17.8326C10.5674 17.9163 10.2884 17.9535 10 17.9535ZM5.86977 1.39535C3.40465 1.39535 1.39535 3.41395 1.39535 5.89767C1.39535 12.2512 7.50698 15.786 9.65581 16.5209C9.82326 16.5767 10.186 16.5767 10.3535 16.5209C12.493 15.786 18.614 12.2605 18.614 5.89767C18.614 3.41395 16.6047 1.39535 14.1395 1.39535C12.7256 1.39535 11.414 2.05581 10.5674 3.2C10.307 3.55349 9.71163 3.55349 9.45116 3.2C8.58605 2.04651 7.28372 1.39535 5.86977 1.39535Z'
      fill='#253017'
    />
  </svg>
);

const LogoutIcon = () => (
  <svg
    width='20'
    height='20'
    viewBox='0 0 20 20'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M6.82571 20H6.95229C11.2756 20 13.3593 18.296 13.7196 14.4791C13.7585 14.0798 13.4664 13.7196 13.0574 13.6806C12.668 13.6417 12.298 13.9435 12.259 14.3427C11.9766 17.4002 10.5355 18.5394 6.94255 18.5394H6.81597C2.85297 18.5394 1.45083 17.1373 1.45083 13.1743V6.82571C1.45083 2.86271 2.85297 1.46056 6.81597 1.46056H6.94255C10.555 1.46056 11.9961 2.61928 12.259 5.73515C12.3077 6.13437 12.6485 6.43622 13.0574 6.39727C13.4664 6.36806 13.7585 6.00779 13.7293 5.60857C13.3982 1.7332 11.3048 0 6.95229 0H6.82571C2.04479 0 0 2.04479 0 6.82571V13.1743C0 17.9552 2.04479 20 6.82571 20Z'
      fill='#253017'
    />
    <path
      d='M7.05889 10.7301H18.1397C18.5389 10.7301 18.87 10.399 18.87 9.99981C18.87 9.60059 18.5389 9.26953 18.1397 9.26953H7.05889C6.65967 9.26953 6.32861 9.60059 6.32861 9.99981C6.32861 10.399 6.65967 10.7301 7.05889 10.7301Z'
      fill='#253017'
    />
    <path
      d='M15.9681 13.9918C16.1531 13.9918 16.3381 13.9236 16.4842 13.7775L19.7461 10.5156C20.0285 10.2332 20.0285 9.76585 19.7461 9.48348L16.4842 6.22155C16.2018 5.93917 15.7344 5.93917 15.452 6.22155C15.1697 6.50392 15.1697 6.9713 15.452 7.25368L18.1979 9.99954L15.452 12.7454C15.1697 13.0278 15.1697 13.4952 15.452 13.7775C15.5884 13.9236 15.7831 13.9918 15.9681 13.9918Z'
      fill='#253017'
    />
  </svg>
);

interface ProfileProps {
  name: string;
  avatarUrl?: string;
  hasUnreadNotifications?: boolean;
  onNotificationClick?: () => void;
  onFavouritesClick?: () => void;
  onProfileClick?: () => void;
  onLogout?: () => void;
  className?: string;
}

export const Profile = ({
  name,
  avatarUrl,
  hasUnreadNotifications,
  onNotificationClick,
  onFavouritesClick,
  onProfileClick,
  onLogout,
  className
}: ProfileProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dispath = useDispatch<AppDispatch>();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen]);

  return (
    <div ref={containerRef} className={clsx(styles.profile, className)}>
      <div className={styles.icons}>
        <button
          type='button'
          className={styles.iconButton}
          onClick={onNotificationClick}
          aria-label='Уведомления'
          aria-pressed={hasUnreadNotifications}
        >
          {hasUnreadNotifications ? (
            <NotificationsUnreadIcon />
          ) : (
            <NotificationsIcon />
          )}
        </button>
        <button
          type='button'
          className={styles.iconButton}
          onClick={onFavouritesClick}
          aria-label='Избранное'
        >
          <FavouritesIcon />
        </button>
      </div>

      <div className={styles.avatarWrapper}>
        <button
          type='button'
          className={styles.avatarButton}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label='Открыть меню профиля'
        >
          <span className={styles.name}>{name}</span>
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} className={styles.avatar} />
          ) : (
            <div className={styles.avatarFallback}>
              {name.charAt(0).toUpperCase()}
            </div>
          )}
        </button>

        <div
          className={clsx(styles.dropdown, { [styles.dropdownOpen]: isOpen })}
          aria-hidden={!isOpen}
        >
          <button
            type='button'
            className={styles.dropdownItem}
            onClick={() => {
              onProfileClick?.();
              setIsOpen(false);
            }}
          >
            Личный кабинет
          </button>
          <button
            type='button'
            className={styles.dropdownItem}
            onClick={() => {
              setIsOpen(false);
              dispath(logout());
              onLogout?.();
            }}
          >
            Выйти из аккаунта
            <LogoutIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
