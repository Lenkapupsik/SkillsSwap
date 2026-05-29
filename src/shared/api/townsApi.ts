import towns from '../../entities/towns/towns';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const delayTime = 3000;

export const getTownsApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      if (towns) {
        resolve(towns);
      } else {
        reject('error');
      }
    });
  });
};
