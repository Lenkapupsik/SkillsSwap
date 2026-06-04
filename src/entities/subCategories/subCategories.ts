import mockSubcategoriesUrl from '/db/subcategories.json?url';
import type { TSubcategory } from '../../shared/lib/types';
import categories from '../categories/category';

type TMockSubcategory = {
  id: string;
  name: string;
  categoryId: string;
};

type SubcategoryMap = {
  [key: string]: TSubcategory;
};

const mockSubcategories = await fetch(mockSubcategoriesUrl).then((res) =>
  res.json()
);

const subcategories: SubcategoryMap = (
  mockSubcategories as TMockSubcategory[]
).reduce((acc, subcategory) => {
  acc[subcategory.id] = {
    id: subcategory.id,
    name: subcategory.name,
    category: categories[subcategory.categoryId]
  };
  return acc;
}, {} as SubcategoryMap);

export default subcategories;

export function getSubcategoryById(id: string): TSubcategory {
  if (subcategories[id]) {
    return subcategories[id];
  } else {
    throw new Error(`Subcategory with id ${id} not found`);
  }
}

export function getAllSubcategories(): TSubcategory[] {
  return Object.values(subcategories);
}
