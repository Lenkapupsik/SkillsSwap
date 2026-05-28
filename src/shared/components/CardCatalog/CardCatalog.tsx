import React from 'react';
import styles from './CardCatalog.module.css';

interface CardCatalogProps {
  title?: string;                        // 1. заголовок
  children?: React.ReactNode;            // 2. наличие кнопки (через children)
  direction?: 'horizontal' | 'vertical'; // 3. направление. По умолчанию - вертикально
  isInfinite?: boolean;                  // 4. наличие бесконечного скролла (по умолчанию)
  items: any[];                          // 5. массив карточек
}

export const CardCatalog: React.FC<CardCatalogProps> = ({
  title,
  children,
  direction = 'vertical',
  isInfinite = true,
  items = []
}) => {
  
  const displayedItems = isInfinite ? items : items.slice(0, 3);

  return (
    <section className={styles.catalogSection}>
      {/* Шапка каталога: заголовок и кнопка "Смотреть все"*/}
      <div className={styles.catalogHeader}>
        {title && <h2 className={styles.catalogTitle}>{title}</h2>}
        {children && <div className={styles.actionButton}>{children}</div>}
      </div>
      
      {/* Сетка */}
      <div className={`${styles.cardsGrid} ${styles[direction]}`}>
        {displayedItems.map((item, index) => (
          <div key={index} className={styles.cardWrapper}>
            {/* Временная заглушка */}
            <div className={styles.cardMock}>
              <div className={styles.avatarMock}></div>
              <h3>{item.name || `Пользователь ${index + 1}`}</h3>
              <p className={styles.subText}>Санкт-Петербург, 24 года</p>
              <div className={styles.tagsMock}>
                <span>Игра на барабанах</span>
              </div>
              <button className={styles.btnMock}>Подробнее</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};