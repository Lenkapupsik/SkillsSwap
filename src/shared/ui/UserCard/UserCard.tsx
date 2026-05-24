import { useState, useMemo } from 'react';
import clsx from 'clsx';
import { parse, differenceInYears, isValid } from 'date-fns';
import { Avatar } from '../Avatar/Avatar';
import { Tag } from '../Tag/Tag';
import { Button } from '../Button/Button';
import { Toggle } from '../Toggle/Toggle';
import type { TCategory, TUser, TUserSkill } from '../../lib/types';
import styles from './UserCard.module.css';

export interface UserCardProps {
  user: Partial<TUser>;
  /** Навык "Может научить" */
  teachSkill?: Partial<TUserSkill>;
  /** Навыки "Хочет научиться" */
  learnSkills?: Partial<TUserSkill>[];
  /** Город пользователя */
  city?: string;
  /** Обработчик добавления/удаления из избранного */
  onFavorite?: (userId: number) => void;
  /** В избранном или нет */
  isFavorite?: boolean;
  /** Обработчик клика "Подробнее" */
  onDetails?: (userId: number) => void;
  /** Дополнительный класс */
  className?: string;
  /** Вариант отображения */
  variant?: 'compact' | 'detailed';
}

/** Безопасный расчет возраста через date-fns */
function calculateAge(birthdate: string): number | null {
  if (!birthdate) return null;

  try {
    const birthDate = parse(birthdate, 'dd.MM.yyyy', new Date());
    
    if (!isValid(birthDate)) {
      console.warn(`Invalid birthdate: ${birthdate}`);
      return null;
    }

    const age = differenceInYears(new Date(), birthDate);
    
    if (age < 0 || age > 150) {
      console.warn(`Unreasonable age calculated: ${age} from birthdate: ${birthdate}`);
      return null;
    }

    return age;
  } catch (error) {
    console.error(`Error calculating age from birthdate: ${birthdate}`, error);
    return null;
  }
}

/** Возвращает правильное склонение для слова "год" */
function getAgeSuffix(age: number): string {
  const lastDigit = age % 10;
  const lastTwoDigits = age % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'лет';
  }

  if (lastDigit === 1) {
    return 'год';
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'года';
  }

  return 'лет';
}

export function UserCard({
  user,
  teachSkill,
  learnSkills = [],
  city,
  onFavorite,
  isFavorite = false,
  onDetails,
  className = '',
  variant = 'compact',
}: UserCardProps) {
  const [expandedLearnSkills, setExpandedLearnSkills] = useState(false);

  const age = useMemo(() => calculateAge(user.birthdate || ''), [user.birthdate]);
  const isDetailed = variant === 'detailed';

  const handleDetails = () => {
    if (user.id && onDetails) {
      onDetails(user.id);
    }
  };

  const handleFavorite = () => {
    if (user.id && onFavorite) {
      onFavorite(user.id);
    }
  };

  // Формируем строку с городом и возрастом
  const locationText = [
    city,
    age !== null ? `${age} ${getAgeSuffix(age)}` : null
  ]
    .filter(Boolean)
    .join(', ');

  // Максимальное количество тегов в строке для компактного вида
  const MAX_VISIBLE_TAGS = 2;

  // Видимые теги и скрытые
  const visibleLearnSkills = isDetailed
    ? expandedLearnSkills
      ? learnSkills
      : learnSkills.slice(0, MAX_VISIBLE_TAGS)
    : learnSkills.slice(0, MAX_VISIBLE_TAGS);

  const hiddenLearnCount = learnSkills.length - MAX_VISIBLE_TAGS;

  return (
    <article className={clsx(styles.card, isDetailed && styles.detailed, className)}>
      <div className={styles.header}>
        <Avatar
          src={user.avatar}
          size="large"
          alt={user.name || ''}
          initials={user.name?.charAt(0) || '?'}
        />
        <div className={styles.userInfo}>
          <h3 className={styles.name}>{user.name}</h3>
          {locationText && (
            <p className={styles.location}>{locationText}</p>
          )}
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

      {isDetailed && user.description && (
        <p className={styles.description}>{user.description}</p>
      )}

      <div className={styles.skills}>
        {teachSkill && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Может научить:</span>
            <div className={styles.tags}>
              <Tag
                label={teachSkill.name || ''}
                variant={(teachSkill.category as TCategory) || 'other'}
              />
            </div>
          </div>
        )}

        {learnSkills.length > 0 && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Хочет научиться:</span>
            <div className={styles.tags}>
              {visibleLearnSkills.map((skill, idx) => (
                <Tag
                  key={skill.id || idx}
                  label={skill.name || ''}
                  variant={(skill.category as TCategory) || 'other'}
                />
              ))}
              {!isDetailed && hiddenLearnCount > 0 && (
                <Tag
                  label={`+${hiddenLearnCount}`}
                  variant="other"
                />
              )}
              {isDetailed && hiddenLearnCount > 0 && !expandedLearnSkills && (
                <button
                  className={styles.showMoreTags}
                  onClick={() => setExpandedLearnSkills(true)}
                  type="button"
                >
                  +{hiddenLearnCount}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {!isDetailed && (
        <Button variant="primary" className={styles.detailsButton} onClick={handleDetails}>
          Подробнее
        </Button>
      )}
    </article>
  );
}