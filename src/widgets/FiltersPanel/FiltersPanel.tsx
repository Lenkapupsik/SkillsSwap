// src/widgets/FiltersPanel/FiltersPanel.tsx

import { useState, useMemo, useCallback } from 'react';
import clsx from 'clsx';
import { Checkbox } from '../../shared/ui/Checkbox';
import { RadioGroup } from '../../shared/ui/RadioGroup/RadioGroup';
import { ChevronIcon, CloseIcon } from './icons';
import styles from './FiltersPanel.module.css';
import type { TCategory, TSubcategory, TTown, FiltersState, SkillTypeFilterValue } from '../../shared/lib/types';

export interface FiltersPanelProps {
  categories: TCategory[];
  subcategories: TSubcategory[];
  towns: TTown[];
  filters: FiltersState;
  onSkillTypeChange: (value: SkillTypeFilterValue) => void;
  onGenderChange: (value: FiltersState['gender']) => void;
  onCityToggle: (cityId: string, checked: boolean) => void;
  onSkillToggle: (skillId: string, checked: boolean) => void;
  onReset: () => void;
  className?: string;
  activeFiltersCount: number;
}

export function FiltersPanel({
  categories,
  subcategories,
  towns,
  filters,
  onSkillTypeChange,
  onGenderChange,
  onCityToggle,
  onSkillToggle,
  onReset,
  className = '',
  activeFiltersCount,
}: FiltersPanelProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllTowns, setShowAllTowns] = useState(false);

  const handleCategoryChange = useCallback(
    (categoryId: string, checked: boolean) => {
      // Выбираем/снимаем категорию
      onSkillToggle(categoryId, checked);

      // Раскрываем подкатегории при выборе, скрываем при снятии
      setExpandedCategories(prev => {
        const next = new Set(prev);
        if (checked) {
          next.add(categoryId);
        } else {
          next.delete(categoryId);
        }
        return next;
      });
    },
    [onSkillToggle]
  );

  const visibleCategories = useMemo(() => {
    return showAllCategories ? categories : categories.slice(0, 6);
  }, [categories, showAllCategories]);

  const visibleTowns = useMemo(() => {
    return showAllTowns ? towns : towns.slice(0, 5);
  }, [towns, showAllTowns]);

  const getSubcategories = (categoryId: string) => {
    return subcategories.filter(s => s.category.id === categoryId);
  };

  return (
    <aside className={clsx(styles.filtersPanel, className)}>
      {/* Заголовок */}
      <div className={styles.header}>
        <h2 className={styles.title}>
          Фильтры {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </h2>
        {activeFiltersCount > 0 && (
          <button className={styles.resetBtn} onClick={onReset}>
            Сбросить <CloseIcon />
          </button>
        )}
      </div>

      {/* Радио-группа: Всё / Хочу научиться / Могу научить */}
      <div className={styles.filterSection}>
        <RadioGroup
          name="skillType"
          options={[
            { value: 'all', label: 'Всё' },
            { value: 'learn', label: 'Хочу научиться' },
            { value: 'teach', label: 'Могу научить' },
          ]}
          value={filters.skillType}
          onChange={value => onSkillTypeChange(value as SkillTypeFilterValue)}
          direction="vertical"
        />
      </div>

      {/* Навыки */}
      <div className={styles.filterSection}>
        <h3 className={styles.sectionTitle}>Навыки</h3>
        <div className={styles.list}>
          {visibleCategories.map(category => {
            const isExpanded = expandedCategories.has(category.id);
            const isHovered = hoveredCategory === category.id;
            const subs = getSubcategories(category.id);
            const hasSubs = subs.length > 0;

            return (
              <div key={category.id}>
                <div
                  className={styles.categoryRow}
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                >
                  <Checkbox
                    id={`category-${category.id}`}
                    label={category.name}
                    checked={filters.skillIds.includes(category.id)}
                    onChange={e =>
                      handleCategoryChange(
                        category.id,
                        (e.target as HTMLInputElement).checked
                      )
                    }
                    variant="full"
                  />
                  {hasSubs && (isHovered || isExpanded) && (
                    <button
                      type="button"
                      className={styles.expandBtn}
                      onClick={e => {
                        e.stopPropagation();
                        setExpandedCategories(prev => {
                          const next = new Set(prev);
                          if (next.has(category.id)) {
                            next.delete(category.id);
                          } else {
                            next.add(category.id);
                          }
                          return next;
                        });
                      }}
                    >
                      <ChevronIcon isExpanded={isExpanded} />
                    </button>
                  )}
                </div>

                {hasSubs && isExpanded && (
                  <div className={styles.subList}>
                    {subs.map(sub => (
                      <Checkbox
                        key={sub.id}
                        id={`sub-${sub.id}`}
                        label={sub.name}
                        checked={filters.skillIds.includes(sub.id)}
                        onChange={e =>
                          onSkillToggle(sub.id, (e.target as HTMLInputElement).checked)
                        }
                        variant="full"
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {categories.length > visibleCategories.length && (
          <button
            type="button"
            className={styles.showAllBtn}
            onClick={() => setShowAllCategories(prev => !prev)}
          >
            {showAllCategories ? 'Скрыть' : 'Все категории'}
            <ChevronIcon isExpanded={showAllCategories} />
          </button>
        )}
      </div>

      {/* Пол */}
      <div className={styles.filterSection}>
        <h3 className={styles.sectionTitle}>Пол автора</h3>
        <RadioGroup
          name="gender"
          options={[
            { value: 'all', label: 'Не имеет значения' },
            { value: 'male', label: 'Мужской' },
            { value: 'female', label: 'Женский' },
          ]}
          value={filters.gender}
          onChange={value => onGenderChange(value as FiltersState['gender'])}
          direction="vertical"
        />
      </div>

      {/* Город */}
     <div className={styles.filterSection}>
  <h3 className={styles.sectionTitle}>Город</h3>
  <div className={clsx(styles.list, styles.townsList)}>
    {visibleTowns.map(town => (
      <Checkbox
        key={town.id}
        id={`town-${town.id}`}
        label={town.name}
        checked={filters.cityIds.includes(town.id)}
        onChange={e =>
          onCityToggle(town.id, (e.target as HTMLInputElement).checked)
        }
        variant="full"
      />
    ))}
        </div>

        {towns.length > visibleTowns.length && (
          <button
            type="button"
            className={styles.showAllBtn}
            onClick={() => setShowAllTowns(prev => !prev)}
          >
            {showAllTowns ? 'Скрыть' : 'Все города'}
            <ChevronIcon isExpanded={showAllTowns} />
          </button>
        )}
      </div>
    </aside>
  );
}
