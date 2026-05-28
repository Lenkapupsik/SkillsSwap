// src/widgets/FiltersPanel/useFilters.ts

import { useState, useMemo, useCallback } from 'react';
import type { TUser, FiltersState, SkillTypeFilterValue } from '../../shared/lib/types';

const initialFilters: FiltersState = {
  skillType: 'all',
  gender: 'all',
  cityIds: [],
  skillIds: [],
};

export function useFilters(users: TUser[]) {
  const [filters, setFilters] = useState<FiltersState>(initialFilters);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      // Фильтр по полу
      if (filters.gender !== 'all' && user.gender !== filters.gender) {
        return false;
      }

      // Фильтр по городу
      if (filters.cityIds.length > 0 && !filters.cityIds.includes(user.town.id)) {
        return false;
      }

      // Фильтр по навыкам
      if (filters.skillIds.length > 0) {
        if (filters.skillType === 'teach') {
          // "Могу научить" — проверяем skill пользователя
          return filters.skillIds.includes(user.skill.subCategory.id);
        }
        if (filters.skillType === 'learn') {
          // "Хочу научиться" — проверяем subcategories пользователя
          return user.subcategories.some(sub => filters.skillIds.includes(sub.id));
        }
      }

      return true;
    });
  }, [users, filters]);

  const setSkillType = useCallback((skillType: SkillTypeFilterValue) => {
    setFilters(prev => ({ ...prev, skillType, skillIds: [] }));
  }, []);

  const setGender = useCallback((gender: 'all' | 'male' | 'female') => {
    setFilters(prev => ({ ...prev, gender }));
  }, []);

  const toggleCity = useCallback((cityId: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      cityIds: checked
        ? [...prev.cityIds, cityId]
        : prev.cityIds.filter(id => id !== cityId),
    }));
  }, []);

  const toggleSkill = useCallback((skillId: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      skillIds: checked
        ? [...prev.skillIds, skillId]
        : prev.skillIds.filter(id => id !== skillId),
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const activeFiltersCount = useMemo(() => {
    return (
      (filters.skillType !== 'all' ? 1 : 0) +
      (filters.gender !== 'all' ? 1 : 0) +
      filters.cityIds.length +
      filters.skillIds.length
    );
  }, [filters]);

  return {
    filters,
    filteredUsers,
    setSkillType,
    setGender,
    toggleCity,
    toggleSkill,
    resetFilters,
    activeFiltersCount,
  };
}