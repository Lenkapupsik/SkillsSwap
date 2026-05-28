import React, { useState } from 'react';
import { UserCard } from '../../shared/ui/UserCard/UserCard';
import type { TUser } from '../../shared/lib/types'; 
import styles from './CardCatalog.module.css';

interface CardCatalogProps {
  title?: string;
  children?: React.ReactNode;
  direction?: 'horizontal' | 'vertical';
  isInfinite?: boolean;
  items: TUser[];
}

export const CardCatalog: React.FC<CardCatalogProps> = ({
  title,
  children,
  direction = 'vertical',
  isInfinite = true,
  items = []
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const displayedItems = isInfinite || isExpanded ? items : items.slice(0, 3);

  return (
    <section className={styles.catalogSection}>
      <div className={styles.catalogHeader}>
        {title && <h2 className={styles.catalogTitle}>{title}</h2>}
        
        {!isInfinite && items.length > 3 && (
          
          <div className={styles.actionButton} onClick={() => setIsExpanded(!isExpanded)}>
            {children ? (
              children
            ) : (
              <button type="button" className={styles.seeAllBtn}>
                {isExpanded ? 'Скрыть' : 'Смотреть все >'}
              </button>
            )}
          </div>
        )}
      </div>
      
      {displayedItems.length === 0 ? (
        <p className={styles.emptyText}>Нет доступных пользователей для отображения</p>
      ) : (
        <div className={`${styles.cardsGrid} ${styles[direction]}`}>
          {displayedItems.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
};