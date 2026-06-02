import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  filterUsersApi,
  getUsersApi,
  getUsersSortedByCreatedAt,
  getUsersSortedByLike
} from '../../shared/api/usersApi';
import type { TUser } from '../../shared/lib/types';

import type { RootState } from '../../app/store';

export type usersState = {
  filteredUsers: TUser[];
  isFilteredLoading: boolean;
  users: TUser[];
  sortedUsersbyCreatedAt?: TUser[];
  sortedUsersbyRating: TUser[];
  isAllUsersLoading: boolean;
  isSortedByCreatedAtLoading: boolean;
  isSortedByRatingLoading: boolean;
  error: string | null;
};

const usersInitialState: usersState = {
  isFilteredLoading: false,
  filteredUsers: [],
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

export const usersSlice = createSlice({
  name: 'users',
  initialState: usersInitialState,
  reducers: {},
  selectors: {
    getUsers(state) {
      return state;
    },
    getSortedByLike(state) {
      return state.sortedUsersbyRating;
    },
    getSortedByCreatedAt(state) {
      return state.sortedUsersbyCreatedAt;
    },
    getUserById(state, id) {
      return state.users.find((user) => user.id === id);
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
      });
  }
});

export default usersSlice;
export const { getUsers, getSortedByLike, getSortedByCreatedAt, getUserById } =
  usersSlice.selectors;


export const getFilteredUsers = (state: RootState) => state.users.filteredUsers;
export const getIsFilteredLoading = (state: RootState) => state.users.isFilteredLoading;