import type { TNewUser, TUser, TUserDto } from '../../shared/lib/types';
import {
  registerUser,
  filterUsers,
  updateUser,
  type TGenderFilter,
  type TCategoryFilter,
  authorizeUser,
  sortUsersByLikes,
  sortUsersByCreationDate,
  getCurrentUser,
  getAllUsers,
  logoutUser,
  toggleFavoriteUser
} from '../../entities/users/users';
import { delay } from '../lib/delay';
import { userMapperToDto } from '../lib/utils/UserMapper';

const delayTime = 3000;

type filterOptions = {
  gender: TGenderFilter;
  cityIds: string[];
  skillType: TCategoryFilter;
  subcategoryIds: string[];
  categoryIds: string[];
};

export const registerUserApi = (user: TNewUser) => {
  return new Promise<TUserDto>((resolve, reject) => {
    delay(delayTime).then(() => {
      const newUserId = registerUser(user);
      if (newUserId) resolve(newUserId);
      reject('User not registered');
    });
  });
};

export const updateUserApi = (user: TUser) => {
  const newUser = userMapperToDto(user);
  return new Promise<TUserDto>((resolve, reject) => {
    delay(delayTime).then(() => {
      const updatedUser = updateUser(newUser);
      if (updatedUser) resolve(updatedUser);
      reject('User not updated');
    });
  });
};

export const toggleLikeUserApi = (userId: string) => {
  return new Promise<TUserDto[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const users = toggleFavoriteUser(userId);
      if (users) resolve(users);
      reject('Error on toggle favorite');
    });
  });
};

export const authorizeUserApi = (data: { email: string; password: string }) => {
  return new Promise<TUserDto>((resolve, reject) => {
    delay(delayTime).then(() => {
      const user = authorizeUser(data);
      if (user) resolve(user);
      reject('User not authorized');
    });
  });
};

export const getUserApi = () => {
  return new Promise<TUserDto>((resolve, reject) => {
    delay(delayTime).then(() => {
      const user = getCurrentUser();
      if (user) resolve(user);
      reject('Current User not found');
    });
  });
};

export const logoutUserApi = () => {
  return new Promise<string>((resolve) => {
    delay(delayTime).then(() => {
      logoutUser();
      resolve('success');
    });
  });
};

export const getUsersApi = () => {
  return new Promise<TUserDto[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const users = getAllUsers();
      if (users) resolve(users);
      reject('Users not found');
    });
  });
};

export const getUsersSortedByLike = () => {
  return new Promise<TUserDto[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const sortedUsersByLike = sortUsersByLikes();
      if (sortedUsersByLike) resolve(sortedUsersByLike);
      reject('Users not found');
    });
  });
};

export const getUsersSortedByCreatedAt = () => {
  return new Promise<TUserDto[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const sortedUsers = sortUsersByCreationDate();
      if (sortedUsers) resolve(sortedUsers);
      reject('Users not found');
    });
  });
};

export const filterUsersApi = (options: filterOptions) => {
  return new Promise<TUserDto[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const users = filterUsers(options);
      if (users) resolve(users);
      reject('Users with filters not found');
    });
  });
};
