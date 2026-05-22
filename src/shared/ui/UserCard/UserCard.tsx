// src/shared/ui/UserCard/UserCard.tsx
import { useState } from 'react';
import clsx from 'clsx';
import { Avatar } from '../Avatar/Avatar';
import { Tag } from '../Tag/Tag';
import type { TCategories } from '../../lib/types';
import { Button } from '../Button/Button';
import styles from './UserCard.module.css';

const HeartIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M12 21.35C11.69 21.35 11.38 21.3 11.08 21.2C7.2 19.9 1 14.7 1 8.5C1 5.4 3.4 3 6.5 3C8.2 3 9.8 3.8 11 5.1C12.2 3.8 13.8 3 15.5 3C18.6 3 21 5.4 21 8.5C21 14.7 14.8 19.9 10.92 21.2C10.62 21.3 10.31 21.35 12 21.35Z'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
    />
  </svg>
);

const FilledHeartIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='#ABD27A'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M12 21.35C11.69 21.35 11.38 21.3 11.08 21.2C7.2 19.9 1 14.7 1 8.5C1 5.4 3.4 3 6.5 3C8.2 3 9.8 3.8 11 5.1C12.2 3.8 13.8 3 15.5 3C18.6 3 21 5.4 21 8.5C21 14.7 14.8 19.9 10.92 21.2C10.62 21.3 10.31 21.35 12 21.35Z'
      fill='#ABD27A'
    />
  </svg>
);

export interface UserCardProps {
  name: string;
  city?: string;
  age?: number;
  avatarSrc?: string;
  description?: string;
  teachSkills?: Array<{ name: string; category: string }>;
  learnSkills?: Array<{ name: string; category: string }>;
  onFavorite?: () => void;
  isFavorite?: boolean;
  onDetails?: () => void;
  className?: string;
  variant?: 'compact' | 'detailed';
}

export function UserCard({
  name,
  city,
  age,
  avatarSrc,
  description,
  teachSkills = [],
  learnSkills = [],
  onFavorite,
  isFavorite = false,
  onDetails,
  className = '',
  variant = 'compact',
}: UserCardProps) {
  const [expanded, setExpanded] = useState(false);

  const handleDetails = () => {
    if (variant === 'detailed') return;
    setExpanded(true);
    onDetails?.();
  };

  if (expanded && variant === 'compact') {
    return null;
  }

  const getTagVariant = (category: string): TCategories => {
    const categoryMap: Record<string, TCategories> = {
      'Бизнес и карьера': 'business',
      'Иностранные языки': 'languages',
      'Дом и уют': 'home',
      'Творчество и искусство': 'art',
      'Образование и развитие': 'education',
      'Здоровье и лайфстайл': 'health',
      business: 'business',
      languages: 'languages',
      home: 'home',
      art: 'art',
      education: 'education',
      health: 'health',
    };
    return categoryMap[category] || 'other';
  };

  const isDetailed = variant === 'detailed';

  // Определяем максимальное количество тегов для отображения
  const maxTeachTags = isDetailed ? teachSkills.length : 1;
  const maxLearnTags = isDetailed ? learnSkills.length : 2;

  return (
    <article className={clsx(styles.card, isDetailed && styles.detailed, className)}>
      <div className={styles.header}>
        <Avatar
          src={avatarSrc}
          size="large"
          alt={name}
          initials={name?.charAt(0)}
        />
        <div className={styles.userInfo}>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.location}>{city}, {age} года</p>
        </div>
        {/* Сердечко только для compact версии */}
        {!isDetailed && onFavorite && (
          <Button
            variant="ghost"
            className={styles.favorite}
            onClick={onFavorite}
            aria-label="Избранное"
          >
            {isFavorite ? <FilledHeartIcon /> : <HeartIcon />}
          </Button>
        )}
      </div>

      {/* Описание только в detailed версии */}
      {isDetailed && description && (
        <p className={styles.description}>{description}</p>
      )}

      <div className={styles.skills}>
        {teachSkills.length > 0 && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Может научить:</span>
            <div className={styles.tags}>
              {teachSkills.slice(0, maxTeachTags).map((skill, idx) => (
                <Tag
                  key={idx}
                  label={skill.name}
                  variant={getTagVariant(skill.category)}
                />
              ))}
              {!isDetailed && teachSkills.length > maxTeachTags && (
                <Tag label={`+${teachSkills.length - maxTeachTags}`} variant="other" />
              )}
            </div>
          </div>
        )}

        {learnSkills.length > 0 && (
          <div className={styles.skillRow}>
            <span className={styles.skillLabel}>Хочет научиться:</span>
            <div className={styles.tags}>
              {learnSkills.slice(0, maxLearnTags).map((skill, idx) => (
                <Tag
                  key={idx}
                  label={skill.name}
                  variant={getTagVariant(skill.category)}
                />
              ))}
              {!isDetailed && learnSkills.length > maxLearnTags && (
                <Tag label={`+${learnSkills.length - maxLearnTags}`} variant="other" />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Кнопка только для compact версии */}
      {!isDetailed && (
        <Button variant="primary" className={styles.detailsButton} onClick={handleDetails}>
          Подробнее
        </Button>
      )}
    </article>
  );
}