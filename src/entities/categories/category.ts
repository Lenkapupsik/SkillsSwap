import mockCategoriesUrl from '/db/categories.json?url';
import type { TCategory } from '../../shared/lib/types';

type TMockCategory = {
  id: string;
  name: string;
  label: string;
  url: string;
};

const mockCategories = await fetch(mockCategoriesUrl).then((res) => res.json());

type CategoryMap = {
  [key: string]: TCategory;
};

const categories: CategoryMap = (mockCategories as TMockCategory[]).reduce(
  (acc, category) => {
    acc[category.id] = {
      id: category.id,
      name: category.name,
      label: category.label,
      url: category.url
    };
    return acc;
  },
  {} as CategoryMap
);

export function getCategoryById(id: string): TCategory {
  if (categories[id]) {
    return categories[id];
  } else {
    throw new Error(`Category with id ${id} not found`);
  }
}

export function getAllCategories(): TCategory[] {
  return Object.values(categories);
}

export default categories;
