import styles from './CategoriesList.module.css';

type Category = {
  id: number;
  label: string;
  name: string;
  url: string;
};

type SubCategory = {
  id: number;
  name: string;
  categoryId: number;
};

type CategoriesListProps = {
  categories: Category[];
  subCategories: SubCategory[];
};

export function CategoriesList({
  categories,
  subCategories
}: CategoriesListProps) {
  return (
    <section className={styles.categoriesList}>
      {categories.map((category) => {
        const categorySubCategories = subCategories.filter(
          (subCategory) => subCategory.categoryId === category.id
        );

        return (
          <article className={styles.category} key={category.id}>
            <div className={styles.categoryHeader}>
              <span className={styles.iconWrapper}>
                <img
                  className={styles.icon}
                  src={category.url}
                  alt=""
                  aria-hidden="true"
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
  );
}