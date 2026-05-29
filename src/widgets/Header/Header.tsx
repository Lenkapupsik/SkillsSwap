import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import styles from './Header.module.css';

import { Logo } from '../../shared/ui/Logo/Logo';
import { Input } from '../../shared/ui/Input/Input';
import { Button } from '../../shared/ui/Button/Button';
import { Toggle } from '../../shared/ui/Toggle/Toggle';
import { MenuLink } from '../../shared/ui/MenuLink/MenuLink';
import { Profile } from '../Profile';
import { Modal } from '../../shared/ui/Modal/Modal';

import {
  ChevronDown,
  ChevronUp,
  Search,
  Cross
} from '../../shared/assets/icons';

type HeaderProps = {
  variant?: 'default' | 'auth' | 'authPage';
  className?: string;
  onCloseClick?: () => void;
  isLoggedIn?: boolean;
  currentUser?: {
    name: string;
    avatar: string;
  };
};

export const Header = ({
  variant = 'default',
  className,
  onCloseClick,
  isLoggedIn = false,
  currentUser
}: HeaderProps) => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isSkillsMenuOpen, setIsSkillsMenuOpen] = useState(false);
  const isSearchVisible = variant !== 'authPage';

  const handleSkillsMenuToggle = () => {
    setIsSkillsMenuOpen((prev) => !prev);
  };
  const handleThemeToggle = () => {
    setIsDarkTheme((prev) => !prev);
  };

  if (variant === 'authPage') {
    return (
      <header className={clsx(styles.header, styles.authPageHeader, className)}>
        <div className={styles.logoWrap}>
          <Logo href='/' />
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
    <>
      <header
        className={clsx(
          styles.header,
          variant === 'auth' && styles.authHeader,
          className
        )}
      >
        <div className={styles.logoWrap}>
          <Logo href='/' />
        </div>
        <div className={styles.leftContent}>
          <nav className={styles.nav} aria-label='Основная навигация'>
            <MenuLink to='/about' label='О проекте' />
          </nav>
          <Button
            variant='tertiary'
            className={styles.skillsMenuButton}
            onClick={handleSkillsMenuToggle}
            aria-expanded={isSkillsMenuOpen}
          >
            Все навыки
            <span className={styles.skillsButtonIcon} aria-hidden='true'>
              {isSkillsMenuOpen ? <ChevronUp /> : <ChevronDown />}
            </span>
          </Button>
        </div>

        {isSearchVisible ? (
          <Input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder='Искать навык'
            className={styles.searchInput}
            appearance='borderless'
            leftIcon={<Search />}
            aria-label='Поиск навыков'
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
          {isLoggedIn && currentUser ? (
            <Profile
              name={currentUser.name}
              avatarUrl={currentUser.avatar}
              hasUnreadNotifications={false}
              onNotificationClick={() => {}}
              onFavouritesClick={() => {}}
              onProfileClick={() => {}}
              onLogout={() => {}}
              className={styles.profile}
            />
          ) : (
            <div className={styles.authButtons}>
              <Button
                variant='secondary'
                onClick={() => navigate('/auth')}
                className={styles.authButton}
              >
                Войти
              </Button>
              <Button
                variant='primary'
                onClick={() => navigate('/register')}
                className={styles.registerButton}
              >
                Регистрация
              </Button>
            </div>
          )}
        </div>

        <Modal
          isOpen={isSkillsMenuOpen}
          onClose={handleSkillsMenuToggle}
          withOverlay={false}
        >
          Skills List
        </Modal>
      </header>
    </>
  );
};
