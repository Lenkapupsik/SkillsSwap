import { describe, expect, it } from '@jest/globals';
import type { TUserDto } from '../../shared/lib/types';
import {
  applyUsersFilters,
  filterUsersByCategoryType,
  filterUsersByGender,
  filterUsersByTown
} from './userFilters';

const programmingCategory = {
  id: 'programming',
  name: 'Программирование',
  label: 'Программирование',
  url: 'programming'
};

const designCategory = {
  id: 'design',
  name: 'Дизайн',
  label: 'Дизайн',
  url: 'design'
};

const frontendSubcategory = {
  id: 'frontend',
  name: 'Frontend',
  category: programmingCategory
};

const backendSubcategory = {
  id: 'backend',
  name: 'Backend',
  category: programmingCategory
};

const uiSubcategory = {
  id: 'ui',
  name: 'UI',
  category: designCategory
};

const users: TUserDto[] = [
  {
    id: '1',
    name: 'Анна',
    gender: 'Женский',
    birthdate: '01.01.2000',
    town: {
      id: 'moscow',
      name: 'Москва'
    },
    skill: {
      id: 'skill-1',
      name: 'React',
      description: 'React basics',
      subCategory: frontendSubcategory,
      images: []
    },
    subcategories: [uiSubcategory],
    createdAt: '01.01.2024',
    avatar: '',
    favoriteByYou: [],
    likes: [],
    description: '',
    email: 'anna@test.ru',
    password: '123'
  },
  {
    id: '2',
    name: 'Иван',
    gender: 'Мужской',
    birthdate: '02.01.2000',
    town: {
      id: 'spb',
      name: 'Санкт-Петербург'
    },
    skill: {
      id: 'skill-2',
      name: 'Node.js',
      description: 'Node basics',
      subCategory: backendSubcategory,
      images: []
    },
    subcategories: [frontendSubcategory],
    createdAt: '02.01.2024',
    avatar: '',
    favoriteByYou: [],
    likes: [],
    description: '',
    email: 'ivan@test.ru',
    password: '123'
  }
];

describe('userFilters', () => {
  it('возвращает всех пользователей, если gender = all', () => {
    const result = filterUsersByGender(users, 'all');

    expect(result).toEqual(users);
  });

  it('фильтрует пользователей по женскому полу', () => {
    const result = filterUsersByGender(users, 'female');

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('фильтрует пользователей по мужскому полу', () => {
    const result = filterUsersByGender(users, 'male');

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });

  it('возвращает всех пользователей, если города не выбраны', () => {
    const result = filterUsersByTown(users, []);

    expect(result).toEqual(users);
  });

  it('фильтрует пользователей по городу', () => {
    const result = filterUsersByTown(users, ['moscow']);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('фильтрует по категории навыка, которому пользователь может научить', () => {
    const result = filterUsersByCategoryType(
      users,
      'teach',
      ['programming'],
      []
    );

    expect(result).toHaveLength(2);
    expect(result.map((user) => user.id)).toEqual(['1', '2']);
  });

  it('фильтрует по подкатегории навыка, которому пользователь может научить', () => {
    const result = filterUsersByCategoryType(users, 'teach', [], ['frontend']);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('фильтрует по категории навыка, которому пользователь хочет научиться', () => {
    const result = filterUsersByCategoryType(users, 'learn', ['design'], []);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('фильтрует по подкатегории навыка, которому пользователь хочет научиться', () => {
    const result = filterUsersByCategoryType(users, 'learn', [], ['ui']);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('применяет несколько фильтров последовательно', () => {
    const result = applyUsersFilters(users, {
      gender: 'female',
      cityIds: ['moscow'],
      skillType: 'learn',
      categoryIds: [],
      subcategoryIds: ['ui']
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });
});
