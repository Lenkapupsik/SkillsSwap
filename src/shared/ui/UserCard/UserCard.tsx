import { useState, useMemo } from 'react';
import clsx from 'clsx';
import { Avatar } from '../Avatar/Avatar';
import { Tag } from '../Tag/Tag';
import { Button } from '../Button/Button';
import { Toggle } from '../Toggle/Toggle';
import type { TUser } from '../../lib/types';
import { calculateAge, getAgeSuffix } from '../../lib/utils/age';
import styles from './UserCard.module.css';
import { useSelector } from 'react-redux';
import { getCurrentUser } from '../../../entities/users/users';

export interface UserCardProps {
  /** Пользователь */
  user: Partial<TUser>;
  /** В избранном или нет */
  isFavorite?: boolean;
  /** Обработчик клика на сердечко */
  onFavorite?: (userId: string) => void;
  /** Обработчик клика "Подробнее" */
  onDetails?: (userId: string) => void;
  /** Дополнительный класс */
  className?: string;
  /** Вариант отображения */
  variant?: 'compact' | 'detailed';
  /** Максимальное видимых тегов (0 или null = показать все) */
  maxVisibleTags?: number | null;
}

// Хелперы

function getVisibleSkills<T>(
  skills: T[],
  max: number | null | undefined,
  isExpanded: boolean
): T[] {
  const showAll = max === 0 || max === null || max === undefined;
  if (showAll || isExpanded) return skills;
  return skills.slice(0, max);
}

function getHiddenCount(total: number, max: number | null | undefined): number {
  const showAll = max === 0 || max === null || max === undefined;
  return showAll ? 0 : total - max;
}

// Компонент

export function UserCard({
  user,
  isFavorite = false,
  onFavorite,
  onDetails,
  className = '',
  variant = 'compact',
  maxVisibleTags = 2
}: UserCardProps) {
  const [expandedLearnSkills, setExpandedLearnSkills] = useState(false);
  const age = useMemo(() => calculateAge(user.birthdate), [user.birthdate]);
  const isDetailed = variant === 'detailed';
  const currentUser = useSelector(getCurrentUser);
  const [favorite, setFavorite] = useState<boolean>(isFavorite || false);

  const credentials = [
    user.town?.name,
    age !== null ? `${age} ${getAgeSuffix(age)}` : null
  ]
    .filter(Boolean)
    .join(', ');

  const handleFavorite = () => {
    if (currentUser) {
      setFavorite(!favorite);
      if (user.id && onFavorite) onFavorite(user.id);
    }
  };

  const handleDetails = () => {
    if (user.id && onDetails) onDetails(user.id);
  };

  const learnSkills = user.subcategories || [];
  const visibleLearnSkills = getVisibleSkills(
    learnSkills,
    maxVisibleTags,
    expandedLearnSkills
  );
  const hiddenLearnCount = getHiddenCount(learnSkills.length, maxVisibleTags);

  return (
    <article
      className={clsx(styles.card, isDetailed && styles.detailed, className)}
    >
      {/* Header */}
      <div className={styles.header}>
        <Avatar
          src={user.avatar}
          size='large'
          alt={user.name || ''}
          initials={user.name?.charAt(0) || '?'}
        />
        <div className={styles.userInfo}>
          <h3 className={styles.name}>{user.name}</h3>
          {credentials && <p className={styles.credentials}>{credentials}</p>}
        </div>
        {!isDetailed && onFavorite && (
          <Toggle
            variant='icon'
            isToggled={favorite}
            onClick={handleFavorite}
            label='Избранное'
            className={styles.favorite}
          />
        )}
      </div>

      {/* Description */}
      {isDetailed && user.description && (
        <p className={styles.description}>{user.description}</p>
      )}

      {/* Skills */}
      <div className={styles.skills}>
        {user.skill && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Может научить:</span>
            <div className={styles.tags}>
              <Tag
                label={user.skill.name}
                categoryName={user.skill.subCategory.category.name}
              />
            </div>
          </div>
        )}

        {learnSkills.length > 0 && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Хочет научиться:</span>
            <div
              className={clsx(
                styles.tags,
                expandedLearnSkills && styles.tagsExpanded
              )}
            >
              {visibleLearnSkills.map((skill) => (
                <Tag
                  key={skill.id}
                  label={skill.name}
                  categoryName={skill.category.name}
                />
              ))}
              {hiddenLearnCount > 0 && !expandedLearnSkills && (
                <button
                  type='button'
                  className={styles.expandTagsBtn}
                  onClick={() => setExpandedLearnSkills(true)}
                >
                  +{hiddenLearnCount}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Details button */}
      {!isDetailed && (
        <Button
          variant='primary'
          className={styles.detailsButton}
          onClick={handleDetails}
        >
          Подробнее
        </Button>
      )}
    </article>
  );
}
