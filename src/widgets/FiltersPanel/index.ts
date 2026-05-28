// src/widgets/FiltersPanel/index.ts

export { FiltersPanel } from './FiltersPanel';
export { useFilters } from './UseFilters';
export { ChevronIcon, CloseIcon } from './icons';
export type { FiltersPanelProps } from './FiltersPanel';

// Реэкспорт типов из lib для удобства использования
export type {
  TCategory,
  TSubcategory,
  TTown,
  TSkill,
  TUser,
  FiltersState,
  SkillTypeFilterValue,
} from '../../shared/lib/types';