import clsx from 'clsx';
import styles from './CategoriesList.module.css';
import { Modal } from '../../shared/ui/Modal/Modal';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { getAllCategoriesSelector } from '../../features/skill/categoriesSlice';
import { getSubCategories } from '../../features/skill/subCategoriesSlice';

export function CategoriesList() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const categories = useSelector(getAllCategoriesSelector);
  const subcategories = useSelector(getSubCategories).subCategories;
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
          const categorySubCategories = subcategories.filter(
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
