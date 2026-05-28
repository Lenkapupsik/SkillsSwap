import mockTowns from '../../../public/db/towns.json';
import type { TTown } from '../../shared/lib/types';

type TMockTown = {
  id: string;
  name: string;
};

type TownsMap = {
  [key: string]: TTown;
};

const towns: TownsMap = (mockTowns as TMockTown[]).reduce((acc, town) => {
  acc[town.id] = {
    id: town.id,
    name: town.name
  };
  return acc;
}, {} as TownsMap);

export function getTownById(id: string): TTown {
  if (mockTowns[id]) {
    return mockTowns[id];
  } else {
    throw new Error(`Town with id ${id} not found`);
  }
}

export function getAllTowns(): TTown[] {
  return Object.values(mockTowns);
}

export default towns;
