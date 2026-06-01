import clsx from 'clsx';
import type { TCategory, TSubcategory } from '../../shared/lib/types';
import styles from './CategoriesList.module.css';
import { Modal } from '../../shared/ui/Modal/Modal';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type CategoriesListProps = {
  categories: TCategory[];
  subCategories: TSubcategory[];
};

export function CategoriesList({
  categories,
  subCategories
}: CategoriesListProps) {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  return (
    <Modal
      onClose={() => {
        setIsOpen(false);
        navigate(-1);
      }}
      isOpen={isOpen}
      closeOnOverlay={true}
      closeOnEsc={true}
      withOverlay={false}
      position='topLeft'
      bordered={true}
    >
      <section className={styles.categoriesList}>
        {categories.map((category) => {
          const categorySubCategories = subCategories.filter(
            (subCategory) => subCategory.category.id === category.id
          );

          return (
            <article className={styles.category} key={category.id}>
              <div className={styles.categoryHeader}>
                <span
                  className={clsx(styles[category.name], styles.iconWrapper)}
                >
                  <img
                    className={styles.icon}
                    src={category.url}
                    alt=''
                    aria-hidden='true'
                  />
                </span>

                <h3 className={styles.title}>{category.label}</h3>
              </div>

              <ul className={styles.subCategories}>
                {categorySubCategories.map((subCategory) => (
                  <li className={styles.subCategory} key={subCategory.id}>
                    {subCategory.name}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>
    </Modal>
  );
}
