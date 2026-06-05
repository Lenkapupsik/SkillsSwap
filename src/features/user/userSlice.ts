import {
  createAsyncThunk,
  createSelector,
  createSlice,
  type PayloadAction
} from '@reduxjs/toolkit';
import type { TUserDto } from '../../shared/lib/types';
import {
  filterUsersApi,
  getUsersApi,
  getUsersSortedByCreatedAt,
  getUsersSortedByLike,
  toggleLikeUserApi
} from '../../shared/api/usersApi';
import { userMapperFromDto } from '../../shared/lib/utils/UserMapper';
import type { RootState } from '../../app/store';

export type FilteredUsersSort = 'date' | 'like' | null;

export type usersState = {
  filteredUsers: TUserDto[];
  filteredUsersSort: FilteredUsersSort;
  searchValue: string;
  isFilteredLoading: boolean;
  users: TUserDto[];
  sortedUsersbyCreatedAt?: TUserDto[];
  sortedUsersbyRating: TUserDto[];
  isAllUsersLoading: boolean;
  isSortedByCreatedAtLoading: boolean;
  isSortedByRatingLoading: boolean;
  error: string | null;
};

const usersInitialState: usersState = {
  isFilteredLoading: false,
  filteredUsers: [],
  filteredUsersSort: null,
  searchValue: '',
  users: [],
  sortedUsersbyCreatedAt: [],
  sortedUsersbyRating: [],
  isAllUsersLoading: false,
  isSortedByCreatedAtLoading: false,
  isSortedByRatingLoading: false,
  error: null
};

export const fetchUsers = createAsyncThunk('users/getUsers', getUsersApi);

export const fetchUsersSortedByCreatedAt = createAsyncThunk(
  'users/getUsersSortedByCreatedAt',
  getUsersSortedByCreatedAt
);

export const fetchUsersSortedByLike = createAsyncThunk(
  'users/getUsersSortedByLike',
  getUsersSortedByLike
);

export const filterUsers = createAsyncThunk(
  'users/filterUsers',
  filterUsersApi
);

export const toggleFavorite = createAsyncThunk(
  'toggleFavorite',
  toggleLikeUserApi
);

const UsersNull = [];

const getAllUsers = (state: RootState) => state.users;

export const selectAllUsers = createSelector([getAllUsers], (users) => {
  if (users.users.length > 0) {
    return [...users.users.map((user) => userMapperFromDto(user))];
  } else {
    return UsersNull;
  }
});

const getAllUsersSortedByCreatedAt = (state: RootState) =>
  state.users.sortedUsersbyCreatedAt;

export const getSortedByCreatedAt = createSelector(
  [getAllUsersSortedByCreatedAt],
  (users) => {
    if (users.length > 0) {
      return [...users.map((user) => userMapperFromDto(user))];
    } else {
      return UsersNull;
    }
  }
);

const getAllUsersSortedByLike = (state: RootState) =>
  state.users.sortedUsersbyRating;

export const getSortedByLike = createSelector(
  [getAllUsersSortedByLike],
  (users) => {
    if (users.length > 0) {
      return [...users.map((user) => userMapperFromDto(user))];
    } else {
      return UsersNull;
    }
  }
);

const getAllFilteredUsers = (state: RootState) => state.users.filteredUsers;

export const getFilteredUsers = createSelector(
  [getAllFilteredUsers],
  (users) => {
    if (users.length > 0) {
      return [...users.map((user) => userMapperFromDto(user))];
    } else {
      return UsersNull;
    }
  }
);

export const usersSlice = createSlice({
  name: 'users',
  initialState: usersInitialState,
  reducers: {
    setFilteredUsersSort(state, action: PayloadAction<FilteredUsersSort>) {
      state.filteredUsersSort = action.payload;
    },
    setSearchValue(state, action: PayloadAction<string>) {
      state.searchValue = action.payload;
    }
  },
  selectors: {
    getUsers(state) {
      return [...state.users.map((user) => userMapperFromDto(user))];
    },
    getUsersStatus(state) {
      return state.isAllUsersLoading;
    },
    getUsersError(state) {
      return state.error;
    },
    getSortedByLike(state) {
      return state.sortedUsersbyRating.map((user) => userMapperFromDto(user));
    },
    getSortedByLikeStatus(state) {
      return state.isSortedByRatingLoading;
    },
    getSortedByCreatedAt(state) {
      return state.sortedUsersbyCreatedAt.map((user) =>
        userMapperFromDto(user)
      );
    },
    getSortedByCreatedAtStatus(state) {
      return state.isSortedByCreatedAtLoading;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isAllUsersLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.isAllUsersLoading = false;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isAllUsersLoading = false;
      })
      .addCase(fetchUsersSortedByCreatedAt.pending, (state) => {
        state.isSortedByCreatedAtLoading = true;
        state.error = null;
      })
      .addCase(fetchUsersSortedByCreatedAt.fulfilled, (state, action) => {
        state.sortedUsersbyCreatedAt = action.payload;
        state.isSortedByCreatedAtLoading = false;
        state.error = null;
      })
      .addCase(fetchUsersSortedByCreatedAt.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isSortedByCreatedAtLoading = false;
      })
      .addCase(fetchUsersSortedByLike.pending, (state) => {
        state.isSortedByRatingLoading = true;
        state.error = null;
      })
      .addCase(fetchUsersSortedByLike.fulfilled, (state, action) => {
        state.sortedUsersbyRating = action.payload;
        state.isSortedByRatingLoading = false;
        state.error = null;
      })
      .addCase(fetchUsersSortedByLike.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isSortedByRatingLoading = false;
      })
      .addCase(filterUsers.pending, (state) => {
        state.isFilteredLoading = true;
        state.error = null;
      })
      .addCase(filterUsers.fulfilled, (state, action) => {
        state.filteredUsers = action.payload;
        state.isFilteredLoading = false;
        state.error = null;
      })
      .addCase(filterUsers.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isFilteredLoading = false;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.error = null;
        state.users = action.payload;
      });
  }
});

export default usersSlice;

export const { setFilteredUsersSort, setSearchValue } = usersSlice.actions;

export const getIsFilteredLoading = (state: RootState) =>
  state.users.isFilteredLoading;

export const getFilteredUsersSort = (state: RootState) =>
  state.users.filteredUsersSort;

export const getSearchValue = (state: RootState) => state.users.searchValue;

export const {
  getUsers,
  getUsersError,
  getUsersStatus,
  getSortedByLikeStatus,
  getSortedByCreatedAtStatus
} = usersSlice.selectors;
