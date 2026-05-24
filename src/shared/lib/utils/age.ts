import { parse, differenceInYears, isValid } from 'date-fns';

/** Расчет возраста через date-fns */
export function calculateAge(birthdate: string): number | null {
  if (!birthdate) return null;

  try {
    const birthDate = parse(birthdate, 'dd.MM.yyyy', new Date());

    if (!isValid(birthDate)) {
      return null;
    }

    const age = differenceInYears(new Date(), birthDate);

    if (age < 0 || age > 150) {
      return null;
    }

    return age;
  } catch {
    return null;
  }
}

/** Склонение "год/года/лет" */
export function getAgeSuffix(age: number): string {
  const lastDigit = age % 10;
  const lastTwoDigits = age % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'лет';
  }

  if (lastDigit === 1) {
    return 'год';
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'года';
  }

  return 'лет';
}