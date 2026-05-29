import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { TUser } from '../../widgets/FiltersPanel';
import type { TNewUser } from '../../shared/lib/types';
import {
  authorizeUserApi,
  getUserApi,
  logoutUserApi,
  registerUserApi,
  updateUserApi
} from '../../shared/api/usersApi';

type TUserState = {
  isAuthChecked: boolean;
  isAuthenticated: boolean;
  currentUser: TUser | null;
  authError: string | null;
  authRequest: boolean;
};

const initialState: TUserState = {
  isAuthChecked: false,
  isAuthenticated: false,
  currentUser: null,
  authError: null,
  authRequest: false
};

export const registerUser = createAsyncThunk(
  'user/registerUser',
  async (user: TNewUser) => registerUserApi(user)
);

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async (data: { email: string; password: string }) => {
    const response = authorizeUserApi(data);
    return response;
  }
);

export const getUser = createAsyncThunk('user/getUser', getUserApi);

export const updateUser = createAsyncThunk(
  'user/updateUser',
  async (user: TUser) => updateUserApi(user)
);

export const logout = createAsyncThunk('user/logoutUser', async () =>
  logoutUserApi()
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  selectors: {
    getUserData(state) {
      return state.currentUser;
    },
    getIsAuthChecked(state) {
      return state.isAuthChecked;
    },
    getAuthStatus(state) {
      return {
        authError: state.authError,
        authRequest: state.authRequest,
        isAuthChecked: state.isAuthChecked,
        IsAuthenticated: state.isAuthenticated
      };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.currentUser = action.payload as TUser;
        state.isAuthenticated = true;
        state.isAuthChecked = true;
        state.authRequest = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.authError = action.error.message as string;
        state.authRequest = false;
        state.isAuthChecked = true;
      })
      .addCase(loginUser.pending, (state) => {
        state.authRequest = true;
        state.authError = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.currentUser = action.payload as TUser;
        state.isAuthenticated = false;
        state.isAuthChecked = false;
        state.authRequest = false;
        state.authError = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.authError = action.error.message as string;
        state.authRequest = false;
      })
      .addCase(registerUser.pending, (state) => {
        state.authRequest = true;
        state.authError = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.authRequest = false;
        state.currentUser = action.payload as TUser;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.authError = action.error.message as string;
        state.authRequest = false;
      })
      .addCase(updateUser.pending, (state) => {
        state.authRequest = true;
        state.authError = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.currentUser = null;
        state.isAuthenticated = false;
        state.isAuthChecked = false;
        state.authRequest = false;
        state.authError = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.authError = action.error.message as string;
        state.authRequest = false;
      })
      .addCase(logout.pending, (state) => {
        state.authRequest = true;
        state.authError = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.currentUser = action.payload as TUser;
        state.isAuthChecked = true;
        state.authRequest = false;
        state.isAuthenticated = true;
      })
      .addCase(getUser.rejected, (state, action) => {
        state.authError = action.error.message as string;
        state.isAuthChecked = true;
        state.authRequest = false;
      })
      .addCase(getUser.pending, (state) => {
        state.authRequest = true;
        state.authError = null;
        state.isAuthChecked = false;
      });
  }
});

export default authSlice;
export const { getUserData, getIsAuthChecked, getAuthStatus } =
  authSlice.selectors;
