import categories from '../../entities/categories/category';
import { delay } from '../lib/delay';
import type { TCategory } from '../lib/types';

const delayTime = 3000;

export const getCategoriesApi = () => {
  return new Promise<TCategory[]>(() => {
    delay(delayTime).then(() => {
      if (categories) return Object.values(categories);
      throw new Error('Categories not found');
    });
  });
};
