import towns from '../../entities/towns/towns';
import { delay } from '../lib/delay';
import type { TTown } from '../lib/types';

const delayTime = 3000;

export const getTownsApi = (): Promise<TTown[]> => {
  return delay(delayTime).then(() => {
    if (towns) return Object.values(towns);
    throw new Error('Towns not found');
  });
};
