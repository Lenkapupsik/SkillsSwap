import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import styles from './HeaderInteface.module.css';

import { Logo } from '../../shared/ui/Logo/Logo';
import { Input } from '../../shared/ui/Input/Input';
import { Button } from '../../shared/ui/Button/Button';
import { Toggle } from '../../shared/ui/Toggle/Toggle';
import { MenuLink } from '../../shared/ui/MenuLink/MenuLink';
import { Profile } from '../Profile';
import type { TUser } from '../../shared/lib/types';
import { ChevronDown, Search, Cross } from '../../shared/assets/icons';
import { routes } from '../../app/routes';
import { useSelector } from 'react-redux';
import { getAuthStatus } from '../../features/auth/authSlice';
import { Preloader } from '../../shared/ui/Preloader/Preloader';

type HeaderProps = {
  variant?: 'default' | 'auth' | 'authPage';
  className?: string;
  onCloseClick?: () => void;
  isLoggedIn?: boolean;
  currentUser?: TUser;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
};

export const HeaderInteface = ({
  variant = 'default',
  className,
  onCloseClick,
  isLoggedIn = false,
  currentUser,
  searchValue = '',
  onSearchChange
}: HeaderProps) => {
  const navigate = useNavigate();
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const isSearchVisible = variant !== 'authPage';
  const authStatus = useSelector(getAuthStatus);

  const handleThemeToggle = () => {
    setIsDarkTheme((prev) => !prev);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange?.(event.target.value);
  };

  if (variant === 'authPage') {
    return (
      <header className={clsx(styles.header, styles.authPageHeader, className)}>
        <div className={styles.logoWrap}>
          <Logo to={routes.home} />
        </div>
        <div className={styles.closeAuthPage}>
          <Button
            variant='tertiary'
            onClick={onCloseClick}
            className={styles.closeButton}
          >
            Закрыть
            <Cross />
          </Button>
        </div>
      </header>
    );
  }

  return (
    <header
      className={clsx(
        styles.header,
        variant === 'auth' && styles.authHeader,
        className
      )}
    >
      <div className={styles.logoWrap}>
        <Logo to={routes.home} />
      </div>
      <div className={styles.leftContent}>
        <nav className={styles.nav} aria-label='Основная навигация'>
          <MenuLink
            to={routes.about}
            label='О проекте'
            className={styles.headerLink}
          />
          <MenuLink
            to={routes.allSkills}
            label='Все навыки'
            Icon={<ChevronDown aria-hidden='true' />}
            className={styles.headerLink}
            withLocation={true}
          />
        </nav>
      </div>

      {isSearchVisible ? (
        <Input
          value={searchValue}
          onChange={handleSearchChange}
          placeholder='Искать навык'
          className={styles.searchInput}
          appearance='borderless'
          leftIcon={<Search />}
          aria-label='Поиск навыков'
          rightButtonIcon={searchValue ? <Cross /> : undefined}
          onRightButtonClick={
            searchValue ? () => onSearchChange?.('') : undefined
          }
        />
      ) : null}

      <Toggle
        isToggled={isDarkTheme}
        onClick={handleThemeToggle}
        label={
          isDarkTheme
            ? 'Переключить на светлую тему'
            : 'Переключить на темную тему'
        }
        variant='theme'
      />
      <div className={styles.rightContent}>
        {authStatus.authRequest ? (
          <Preloader />
        ) : isLoggedIn && currentUser ? (
          <Profile
            name={currentUser.name}
            avatarUrl={currentUser.avatar}
            hasUnreadNotifications={false}
            onNotificationClick={() => {}}
            onFavouritesClick={() => navigate(routes.favorites)}
            onProfileClick={() => navigate(routes.profile)}
            onLogout={() => {}}
            className={styles.profile}
          />
        ) : (
          <div className={styles.authButtons}>
            <Button
              variant='secondary'
              onClick={() => navigate(routes.login)}
              className={styles.authButton}
            >
              Войти
            </Button>
            <Button
              variant='primary'
              onClick={() => navigate(routes.create)}
              className={styles.registerButton}
            >
              Зарегистрироваться
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
