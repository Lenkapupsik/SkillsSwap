import React, { useRef, useState } from 'react';
import styles from './CardCatalog.module.css';
import type { TUser } from '../../shared/lib/types';
import { UserCard } from '../../shared/ui/UserCard';
import InfiniteScroll from 'react-infinite-scroll-component';
import { Button } from '../../shared/ui/Button/Button';
import clsx from 'clsx';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentUser } from '../../entities/users/users';
import type { AppDispatch } from '../../app/store';
import { toggleFavorite } from '../../features/user/userSlice';

const NavigationIcon = () => (
  <svg
    width='32'
    height='32'
    viewBox='0 0 32 32'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
  >
    <rect
      width='32'
      height='32'
      rx='16'
      transform='matrix(-1 0 0 1 32 0)'
      fill='#E4E8DF'
    />
    <path
      d='M13.7932 21.3327C13.6763 21.3327 13.5594 21.2896 13.4671 21.1973C13.2887 21.0189 13.2887 20.7236 13.4671 20.5452L17.4785 16.5338C17.7738 16.2385 17.7738 15.7586 17.4785 15.4633L13.4671 11.452C13.2887 11.2736 13.2887 10.9782 13.4671 10.7998C13.6456 10.6214 13.9409 10.6214 14.1193 10.7998L18.1306 14.8112C18.4444 15.1249 18.6228 15.5495 18.6228 15.9986C18.6228 16.4477 18.4506 16.8722 18.1306 17.186L14.1193 21.1973C14.027 21.2835 13.9101 21.3327 13.7932 21.3327Z'
      fill='#69735D'
    />
  </svg>
);

interface CardCatalogProps {
  title?: string; // 1. заголовок
  children?: React.ReactNode; // 2. наличие кнопки (через children)
  direction?: 'horizontal' | 'vertical'; // 3. направление. По умолчанию - вертикально
  isInfinite?: boolean; // 4. наличие бесконечного скролла (по умолчанию)
  users: TUser[]; // 5. массив карточек
  onDetails?: (userId: string) => void;
  initialItemCount?: number;
  className?: string;
}

export const CardCatalog: React.FC<CardCatalogProps> = ({
  title,
  children,
  direction = 'vertical',
  isInfinite = true,
  users: users = [],
  onDetails,
  initialItemCount: initialItemCount = 3,
  className
}) => {
  const [items, setItems] = useState<TUser[]>(users.slice(0, initialItemCount));
  const [hasMore, setHasMore] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(initialItemCount);
  const containerRef = useRef<HTMLDivElement>(null);
  const currentUser = useSelector(getCurrentUser);
  const dispatch = useDispatch<AppDispatch>();

  const handleFavorite = (id: string) => {
    if (currentUser) {
      dispatch(toggleFavorite(id));
    }
  };

  const loadMore = () => {
    setItems((prev) => [
      ...prev,
      ...users.slice(currentIndex, currentIndex + initialItemCount)
    ]);
    if (currentIndex + initialItemCount >= users.length) {
      setHasMore(false);
    }

    setCurrentIndex(currentIndex + initialItemCount);
  };

  const handleLeftClick = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const handleRightClick = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <section className={clsx(styles.catalog_section, className)}>
      {/* Шапка каталога: заголовок и кнопка "Смотреть все"*/}
      {title ? (
        <div className={styles.catalog_header}>
          {title && <h2 className={styles.catalog_title}>{title}</h2>}
          {children && <div className={styles.action_button}>{children}</div>}
        </div>
      ) : null}

      {/* Сетка */}

      {isInfinite && direction === 'vertical' && (
        <InfiniteScroll
          dataLength={items.length}
          hasMore={hasMore}
          next={loadMore}
          loader={<></>}
        >
          <div className={`${styles[direction]}`}>
            {items.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                isFavorite={
                  currentUser
                    ? currentUser.favoriteByYou.includes(user.id)
                    : false
                }
                onFavorite={handleFavorite}
                onDetails={onDetails}
                variant='compact'
              />
            ))}
          </div>
        </InfiniteScroll>
      )}

      {!isInfinite && direction === 'vertical' && (
        <div className={`${styles[direction]}`}>
          {items.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isFavorite={
                currentUser
                  ? currentUser.favoriteByYou.includes(user.id)
                  : false
              }
              onFavorite={handleFavorite}
              onDetails={onDetails}
              variant='compact'
            />
          ))}
        </div>
      )}

      {!isInfinite && direction === 'horizontal' && (
        <div className={`${styles.catalog_section} ${styles[direction]}`}>
          {items.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isFavorite={
                currentUser
                  ? currentUser.favoriteByYou.includes(user.id)
                  : false
              }
              onFavorite={handleFavorite}
              onDetails={onDetails}
              variant='compact'
            />
          ))}
        </div>
      )}

      {isInfinite && direction === 'horizontal' && (
        <div className={styles.horizontal_container}>
          <span className={styles.left_navigation}>
            <Button type='button' variant='ghost' onClick={handleLeftClick}>
              <NavigationIcon />
            </Button>
          </span>
          <div
            className={`${styles[direction]}`}
            ref={containerRef}
            id='scroll'
          >
            <InfiniteScroll
              dataLength={items.length}
              hasMore={hasMore}
              next={loadMore}
              onScroll={loadMore}
              loader={<></>}
              scrollThreshold={'1px'}
              scrollableTarget='scroll'
            >
              <div className={`${styles[direction]}`}>
                {items.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    isFavorite={
                      currentUser
                        ? currentUser.favoriteByYou.includes(user.id)
                        : false
                    }
                    onFavorite={handleFavorite}
                    onDetails={onDetails}
                    variant='compact'
                  />
                ))}
              </div>
            </InfiniteScroll>
          </div>
          <span className={styles.right_navigation}>
            <Button type='button' variant='ghost' onClick={handleRightClick}>
              <NavigationIcon />
            </Button>
          </span>
        </div>
      )}
    </section>
  );
};
