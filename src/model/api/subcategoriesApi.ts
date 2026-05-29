import subCategories, {
  getSubcategoryById
} from '../subCategories/subCategories';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getSubCategoriesApi = () => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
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
    delay(3000).then(() => {
      const subcategory = getSubcategoryById(id);
      if (subcategory) {
        resolve(subcategory);
      } else {
        reject('error');
      }
    });
  });
};
