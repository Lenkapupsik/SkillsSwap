import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TUser } from '../../shared/lib/types';
import {
  filterUsersApi,
  getUsersApi,
  getUsersSortedByCreatedAt,
  getUsersSortedByLike
} from '../../shared/api/usersApi';

export type usersState = {
  users: TUser[];
  sortedUsers: {
    byCreatedAt?: TUser[];
    byRating: TUser[];
  };
  isLoading: boolean;
  error: string | null;
};

const usersInitialState: usersState = {
  users: [],
  sortedUsers: {
    byCreatedAt: [],
    byRating: []
  },
  isLoading: false,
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
      return state.sortedUsers.byRating;
    },
    getSortedByCreatedAt(state) {
      return state.sortedUsers.byCreatedAt;
    },
    getUserById(state, id) {
      console.log(state.users);
      return state.users.find((user) => user.id === id);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(fetchUsersSortedByCreatedAt.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsersSortedByCreatedAt.fulfilled, (state, action) => {
        state.sortedUsers.byCreatedAt = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchUsersSortedByCreatedAt.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(fetchUsersSortedByLike.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchUsersSortedByLike.fulfilled, (state, action) => {
        state.sortedUsers.byRating = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchUsersSortedByLike.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      })
      .addCase(filterUsers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(filterUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(filterUsers.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      });
  }
});

export default usersSlice;
export const { getUsers, getSortedByLike, getSortedByCreatedAt, getUserById } =
  usersSlice.selectors;
