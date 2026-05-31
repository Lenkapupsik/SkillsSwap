import categories, {
  getAllCategories
} from '../../entities/categories/category';
import { delay } from '../lib/delay';
import type { TCategory } from '../lib/types';

const delayTime = 3000;

export const getCategoriesApi = () => {
  return new Promise<TCategory[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      if (categories) resolve(getAllCategories());
      reject('Categories not found');
    });
  });
};
