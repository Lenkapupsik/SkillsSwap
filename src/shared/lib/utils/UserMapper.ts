import { format, parse } from 'date-fns';
import type { TUser, TUserDto } from '../types';

export function userMapperToDto(user: TUser): TUserDto {
  if (user) {
    return {
      ...user,
      birthdate: format(user.birthdate, 'dd.mm.yyyy'),
      createdAt: format(user.createdAt, 'dd.mm.yyyy')
    };
  }
  return null;
}

export function userMapperFromDto(user: TUserDto): TUser {
  if (user) {
    return {
      ...user,
      birthdate: parse(user.birthdate, 'dd.mm.yyyy', new Date()),
      createdAt: parse(user.createdAt, 'dd.mm.yyyy', new Date())
    };
  }
}
