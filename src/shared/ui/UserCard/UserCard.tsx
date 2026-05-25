// src/shared/ui/UserCard/UserCard.tsx
import { useState, useMemo } from 'react';
import clsx from 'clsx';
import { Avatar } from '../Avatar/Avatar';
import { Tag } from '../Tag/Tag';
import { Button } from '../Button/Button';
import { Toggle } from '../Toggle/Toggle';
import type { TUser, TSkill, TSubcategory } from '../../lib/types';
import { calculateAge, getAgeSuffix } from '../../lib/utils/age';
import styles from './UserCard.module.css';

export interface UserCardProps {
  /** Пользователь */
  user: Partial<TUser>;
  /** Город */
  city?: string;
  /** Навык "Может научить" */
  teachSkill?: TSkill;
  /** Подкатегории "Хочет научиться" */
  learnSkills?: TSubcategory[];
  /** В избранном или нет */
  isFavorite?: boolean;
  /** Обработчик клика на сердечко */
  onFavorite?: (userId: number) => void;
  /** Обработчик клика "Подробнее" */
  onDetails?: (userId: number) => void;
  /** Дополнительный класс */
  className?: string;
  /** Вариант отображения */
  variant?: 'compact' | 'detailed';
  /** Максимальное видимых тегов (0 или null = показать все) */
  maxVisibleTags?: number | null;
}

// Хелперы

function getVisibleSkills(
  skills: TSubcategory[],
  max: number | null | undefined,
  isExpanded: boolean,
): TSubcategory[] {
  const showAll = max === 0 || max === null || max === undefined;
  if (showAll || isExpanded) return skills;
  return skills.slice(0, max);
}

function getHiddenCount(
  total: number,
  max: number | null | undefined,
): number {
  const showAll = max === 0 || max === null || max === undefined;
  return showAll ? 0 : total - max;
}

// Компонент

export function UserCard({
  user,
  city,
  teachSkill,
  learnSkills = [],
  isFavorite = false,
  onFavorite,
  onDetails,
  className = '',
  variant = 'compact',
  maxVisibleTags = 2,
}: UserCardProps) {
  const [expandedLearnSkills, setExpandedLearnSkills] = useState(false);
  const age = useMemo(() => calculateAge(user.birthdate || ''), [user.birthdate]);
  const isDetailed = variant === 'detailed';

  const locationText = [city, age !== null ? `${age} ${getAgeSuffix(age)}` : null]
    .filter(Boolean)
    .join(', ');

  const handleFavorite = () => {
    if (user.id && onFavorite) onFavorite(user.id);
  };

  const handleDetails = () => {
    if (user.id && onDetails) onDetails(user.id);
  };

  const visibleLearnSkills = getVisibleSkills(learnSkills, maxVisibleTags, expandedLearnSkills);
  const hiddenLearnCount = getHiddenCount(learnSkills.length, maxVisibleTags);

  return (
    <article className={clsx(styles.card, isDetailed && styles.detailed, className)}>
      {/* Header */}
      <div className={styles.header}>
        <Avatar
          src={user.avatar}
          size="large"
          alt={user.name || ''}
          initials={user.name?.charAt(0) || '?'}
        />
        <div className={styles.userInfo}>
          <h3 className={styles.name}>{user.name}</h3>
          {locationText && <p className={styles.location}>{locationText}</p>}
        </div>
        {!isDetailed && onFavorite && (
          <Toggle
            variant="icon"
            isToggled={isFavorite}
            onClick={handleFavorite}
            label="Избранное"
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
        {teachSkill && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Может научить:</span>
            <div className={styles.tags}>
              <Tag
                label={teachSkill.name}
                variant="other"
              />
            </div>
          </div>
        )}

        {learnSkills.length > 0 && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Хочет научиться:</span>
            <div className={clsx(styles.tags, expandedLearnSkills && styles.tagsExpanded)}>
              {visibleLearnSkills.map((skill) => (
                <Tag
                  key={skill.id}
                  label={skill.name}
                  variant={skill.category}
                />
              ))}
              {hiddenLearnCount > 0 && !expandedLearnSkills && (
                <button
                  type="button"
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
        <Button variant="primary" className={styles.detailsButton} onClick={handleDetails}>
          Подробнее
        </Button>
      )}
    </article>
  );
}