import subCategories, {
  getSubcategoryById
} from '../../entities/subCategories/subCategories';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const delayTime = 3000;

export const getSubCategoriesApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      if (subCategories) {
        resolve(subCategories);
      } else {
        reject('error');
      }
    });
  });
};

export const getSubcategoryByIdApi = (id: string) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const subcategory = getSubcategoryById(id);
      if (subcategory) {
        resolve(subcategory);
      } else {
        reject('error');
      }
    });
  });
};
