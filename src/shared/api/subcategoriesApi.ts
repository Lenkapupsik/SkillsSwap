import subCategories, {
  getAllSubcategories,
  getSubcategoryById
} from '../../entities/subCategories/subCategories';
import { delay } from '../lib/delay';
import type { TSubcategory } from '../lib/types';

const delayTime = 3000;

export const getSubCategoriesApi = () => {
  return new Promise<TSubcategory[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      if (subCategories) resolve(getAllSubcategories());
      reject('Subcategories not found');
    });
  });
};

export const getSubcategoryByIdApi = (id: string) => {
  return new Promise<TSubcategory>((resolve, reject) => {
    delay(delayTime).then(() => {
      const subcategory = getSubcategoryById(id);
      if (subcategory) resolve(subcategory);
      reject('Subcategory not found');
    });
  });
};
