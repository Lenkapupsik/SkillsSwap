import categories from '../../entities/categories/category';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const delayTime = 3000;

export const getCategoriesApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      if (categories) {
        resolve(categories);
      } else {
        reject('error');
      }
    });
  });
};
