import towns from '../towns/towns';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getTownsApi = () => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      if (towns) {
        resolve(towns);
      } else {
        reject('error');
      }
    });
  });
};
