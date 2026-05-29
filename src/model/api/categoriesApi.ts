import categories from '../categories/category';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getCategoriesApi = () => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      if (categories) {
        resolve(categories);
      } else {
        reject('error');
      }
    });
  });
};
