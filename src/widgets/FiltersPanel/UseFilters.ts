
import { useState, useMemo, useCallback } from 'react';
import type { TUser, TSubcategory, FiltersState, SkillTypeFilterValue } from '../../shared/lib/types';

const initialFilters: FiltersState = {
  skillType: 'all',
  gender: 'all',
  cityIds: [],
  categoryIds: [],
  subcategoryIds: [],
};

export function useFilters(users: TUser[], subcategories: TSubcategory[]) {
  const [filters, setFilters] = useState<FiltersState>(initialFilters);

  const subsByCategory = useMemo(() => {
    const map = new Map<string, TSubcategory[]>();
    subcategories.forEach(sub => {
      const list = map.get(sub.category.id) || [];
      list.push(sub);
      map.set(sub.category.id, list);
    });
    return map;
  }, [subcategories]);

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      if (filters.gender !== 'all' && user.gender !== filters.gender) return false;
      if (filters.cityIds.length > 0 && !filters.cityIds.includes(user.town.id)) return false;

      const hasCategoryFilter = filters.categoryIds.length > 0;
      const hasSubcategoryFilter = filters.subcategoryIds.length > 0;

      if (hasCategoryFilter || hasSubcategoryFilter) {
        if (filters.skillType === 'teach') {
          const skillSub = user.skill.subCategory;
          return (
            filters.categoryIds.includes(skillSub.category.id) ||
            filters.subcategoryIds.includes(skillSub.id)
          );
        }
        if (filters.skillType === 'learn') {
          return user.subcategories.some(sub =>
            filters.categoryIds.includes(sub.category.id) ||
            filters.subcategoryIds.includes(sub.id)
          );
        }
        if (filters.skillType === 'all') {
          const matchesTeach =
            filters.categoryIds.includes(user.skill.subCategory.category.id) ||
            filters.subcategoryIds.includes(user.skill.subCategory.id);
          const matchesLearn = user.subcategories.some(sub =>
            filters.categoryIds.includes(sub.category.id) ||
            filters.subcategoryIds.includes(sub.id)
          );
          return matchesTeach || matchesLearn;
        }
      }

      return true;
    });
  }, [users, filters, subsByCategory]);

  const setSkillType = useCallback((skillType: SkillTypeFilterValue) => {
    setFilters(prev => ({ ...prev, skillType, categoryIds: [], subcategoryIds: [] }));
  }, []);

  const setGender = useCallback((gender: FiltersState['gender']) => {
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

  const toggleCategory = useCallback((categoryId: string, checked: boolean) => {
    setFilters(prev => {
      if (checked) {
        return {
          ...prev,
          categoryIds: [...prev.categoryIds, categoryId],
        };
      } else {
        return {
          ...prev,
          categoryIds: prev.categoryIds.filter(id => id !== categoryId),
        };
      }
    });
  }, []);

  const toggleSubcategory = useCallback(
    (subcategoryId: string, categoryId: string, checked: boolean) => {
      setFilters(prev => {
        const isCategorySelected = prev.categoryIds.includes(categoryId);

        if (checked) {
          if (isCategorySelected) {
            // Убираем полную категорию, оставляем только эту подкатегорию
            return {
              ...prev,
              categoryIds: prev.categoryIds.filter(id => id !== categoryId),
              subcategoryIds: [...prev.subcategoryIds, subcategoryId],
            };
          } else {
            // Просто добавляем подкатегорию
            return {
              ...prev,
              subcategoryIds: [...prev.subcategoryIds, subcategoryId],
            };
          }
        } else {
          if (isCategorySelected) {
            // Неснимаемая ситуация: подкатегория не может быть отмечена при выбранной категории
            return prev;
          } else {
            // Убираем подкатегорию из выбранных
            return {
              ...prev,
              subcategoryIds: prev.subcategoryIds.filter(id => id !== subcategoryId),
            };
          }
        }
      });
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const activeFiltersCount = useMemo(() => {
    return (
      (filters.skillType !== 'all' ? 1 : 0) +
      (filters.gender !== 'all' ? 1 : 0) +
      filters.cityIds.length +
      filters.categoryIds.length +
      filters.subcategoryIds.length
    );
  }, [filters]);

  return {
    filters,
    filteredUsers,
    setSkillType,
    setGender,
    toggleCity,
    toggleCategory,
    toggleSubcategory,
    resetFilters,
    activeFiltersCount,
  };
}