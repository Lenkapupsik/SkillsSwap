import type { FiltersState, TUserDto } from '../../shared/lib/types';

export type TCategoryFilter = 'all' | 'teach' | 'learn';
export type TGenderFilter = 'all' | 'male' | 'female';

export function filterUsersByTown(
  users: TUserDto[],
  townId: string[]
): TUserDto[] {
  if (townId.length === 0) {
    return users;
  }

  return users.filter((user) => townId.includes(user.town.id));
}

export function filterUsersByGender(
  users: TUserDto[],
  gender: string
): TUserDto[] {
  if (gender === 'all') {
    return users;
  }

  const genderMap: Record<string, string> = {
    male: 'Мужской',
    female: 'Женский'
  };
  const targetGender = genderMap[gender];
  if (!targetGender) return users; // fallback
  return users.filter((user) => user.gender === targetGender);
}

export function filterUsersByCategoryType(
  users: TUserDto[],
  categorySearch: TCategoryFilter,
  categoryId: string[],
  subCategoryId: string[]
): TUserDto[] {
  // начинаем с полного множества пользователей
  let result = new Set<TUserDto>();

  if (categoryId.length === 0 && subCategoryId.length === 0) {
    result = new Set(users);
  } else {
    // выбран вариант "все"
    if (categorySearch === 'all') {
      // подкатегории не выбраны
      if (subCategoryId.length === 0) {
        categoryId.forEach((cutId) => {
          users.forEach((user) => {
            if (
              user.skill.subCategory.category.id === cutId ||
              user.subcategories.find((sub) => sub.category.id === cutId)
            ) {
              result.add(user);
            }
          });
        });
        // подкатегории выбраны
      } else {
        subCategoryId.forEach((subId) => {
          users.forEach((user) => {
            if (
              user.subcategories.some((sub) => sub.id === subId) ||
              user.skill.subCategory.id === subId
            ) {
              result.add(user);
            }
          });
        });
      }
      // выбран вариант "учу"
    } else if (categorySearch === 'teach') {
      // подкатегории не выбраны
      if (subCategoryId.length === 0) {
        categoryId.forEach((cutId) => {
          users.forEach((user) => {
            if (user.skill.subCategory.category.id === cutId) {
              result.add(user);
            }
          });
        });
        // подкатегории выбраны
      } else {
        subCategoryId.forEach((subId) => {
          users.forEach((user) => {
            if (user.skill.subCategory.id === subId) {
              result.add(user);
            }
          });
        });
      }
      // выбран вариант "хочу"
    } else if (categorySearch === 'learn') {
      // подкатегории не выбраны
      if (subCategoryId.length === 0) {
        categoryId.forEach((cutId) => {
          users.forEach((user) => {
            if (user.subcategories.find((sub) => sub.category.id === cutId)) {
              result.add(user);
            }
          });
        });
      }
      // подкатегории выбраны
      else {
        subCategoryId.forEach((subId) => {
          users.forEach((user) => {
            if (user.subcategories.some((sub) => sub.id === subId)) {
              result.add(user);
            }
          });
        });
      }
    }
  }
  return Array.from(result);
}

export function applyUsersFilters(
  users: TUserDto[],
  { gender, cityIds, skillType, categoryIds, subcategoryIds }: FiltersState
): TUserDto[] {
  let result: TUserDto[] = users;

  if (gender) {
    result = filterUsersByGender(result, gender);
  }

  if (cityIds.length > 0) {
    result = filterUsersByTown(result, cityIds);
  }

  if (categoryIds.length > 0 || subcategoryIds.length > 0) {
    result = filterUsersByCategoryType(
      result,
      skillType,
      categoryIds,
      subcategoryIds
    );
  }

  return result;
}
