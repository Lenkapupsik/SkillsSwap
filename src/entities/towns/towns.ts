import mockTownsUrl from '/db/towns.json?url';
import type { TTown } from '../../shared/lib/types';

type TMockTown = {
  id: string;
  name: string;
};

type TownsMap = {
  [key: string]: TTown;
};

const mockTowns = await fetch(mockTownsUrl).then((res) => res.json());

const towns: TownsMap = (mockTowns as TMockTown[]).reduce((acc, town) => {
  acc[town.id] = {
    id: town.id,
    name: town.name
  };
  return acc;
}, {} as TownsMap);

export function getTownById(id: string): TTown {
  if (towns[id]) {
    return towns[id];
  } else {
    throw new Error(`Town with id ${id} not found`);
  }
}

export function getAllTowns(): TTown[] {
  return Object.values(towns);
}

export default towns;
