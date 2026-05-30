import subCategories, {
  getSubcategoryById
} from '../../entities/subCategories/subCategories';
import { delay } from '../lib/delay';
import type { TSubcategory } from '../lib/types';

const delayTime = 3000;

export const getSubCategoriesApi = () => {
  return new Promise<TSubcategory[]>(() => {
    delay(delayTime).then(() => {
      if (subCategories) return Object.values(subCategories);
      throw new Error('Subcategories not found');
    });
  });
};

export const getSubcategoryByIdApi = (id: string) => {
  return new Promise<TSubcategory>(() => {
    delay(delayTime).then(() => {
      const subcategory = getSubcategoryById(id);
      if (subcategory) Object.values(subcategory);
      throw new Error('Subcategory not found');
    });
  });
};
