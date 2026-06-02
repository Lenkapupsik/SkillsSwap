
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
  onCategoryToggle: (categoryId: string, checked: boolean) => void;
  onSubcategoryToggle: (subcategoryId: string, categoryId: string, checked: boolean) => void;
  onReset: () => void;
  className?: string;
}

export function FiltersPanel({
  categories,
  subcategories,
  towns,
  filters,
  onSkillTypeChange,
  onGenderChange,
  onCityToggle,
  onCategoryToggle,
  onSubcategoryToggle,
  onReset,
  className = '',
}: FiltersPanelProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllTowns, setShowAllTowns] = useState(false);

  const subsByCategory = useMemo(() => {
    const map = new Map<string, TSubcategory[]>();
    subcategories.forEach(sub => {
      const list = map.get(sub.category.id) || [];
      list.push(sub);
      map.set(sub.category.id, list);
    });
    return map;
  }, [subcategories]);

  const activeFiltersCount = useMemo(() => {
    return (
      (filters.skillType !== 'all' ? 1 : 0) +
      (filters.gender !== 'all' ? 1 : 0) +
      filters.cityIds.length +
      filters.categoryIds.length +
      filters.subcategoryIds.length
    );
  }, [filters]);

  const handleCategoryChange = useCallback(
    (categoryId: string, checked: boolean) => {
      onCategoryToggle(categoryId, checked);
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
    [onCategoryToggle]
  );

  const visibleCategories = useMemo(() => {
    return showAllCategories ? categories : categories.slice(0, 6);
  }, [categories, showAllCategories]);

  const visibleTowns = useMemo(() => {
    return showAllTowns ? towns : towns.slice(0, 5);
  }, [towns, showAllTowns]);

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
            const subs = subsByCategory.get(category.id) || [];
            const hasSubs = subs.length > 0;
            const isExpanded = expandedCategories.has(category.id);
            const isHovered = hoveredCategory === category.id;

            // Шеврон виден либо при наведении, либо когда подкатегории раскрыты
            const showChevron = hasSubs && (isHovered || isExpanded);

            const isCategorySelected = filters.categoryIds.includes(category.id);
            const selectedSubIds = subs.filter(sub => filters.subcategoryIds.includes(sub.id));
            const isPartial = !isCategorySelected && selectedSubIds.length > 0;
            const checked = isCategorySelected || isPartial;
            const variant = isPartial ? 'partial' : 'full';

            return (
              <div key={category.id} className={styles.categoryItem}>
                <div
                  className={styles.categoryRow}
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                >
                  <Checkbox
                    id={`category-${category.id}`}
                    label={category.label}
                    checked={checked}
                    variant={variant}
                    onChange={e =>
                      handleCategoryChange(
                        category.id,
                        (e.target as HTMLInputElement).checked
                      )
                    }
                  />
                  {hasSubs && (
                    <button
                      type="button"
                      className={clsx(styles.expandBtn, {
                        [styles.expandBtnVisible]: showChevron,
                      })}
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
                    {subs.map(sub => {
                      const isSubChecked = filters.subcategoryIds.includes(sub.id);
                      return (
                        <Checkbox
                          key={sub.id}
                          id={`sub-${sub.id}`}
                          label={sub.name}
                          checked={isSubChecked}
                          onChange={e =>
                            onSubcategoryToggle(
                              sub.id,
                              category.id,
                              (e.target as HTMLInputElement).checked
                            )
                          }
                          variant="full"
                        />
                      );
                    })}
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