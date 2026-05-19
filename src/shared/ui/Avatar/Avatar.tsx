import React from 'react';
import styles from './Avatar.module.css';

export type AvatarSize = 'small' | 'large';

interface AvatarProps {
  src?: string;
  size?: AvatarSize;
  alt?: string;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src = '/db/avatars/avatar-man-12.jpg',
  size = 'small',
  alt = 'Avatar',
  className,
}) => {
  const sizeClass = size === 'small' ? styles.small : styles.large;

  return (
    <div className={`${styles.avatar} ${sizeClass} ${className || ''}`}>
      <img src={src} alt={alt} className={styles.image} />
    </div>
  );
};