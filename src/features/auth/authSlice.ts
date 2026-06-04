import {
  createAsyncThunk,
  createSelector,
  createSlice
} from '@reduxjs/toolkit';
import type { TUser } from '../../widgets/FiltersPanel';
import {
  authorizeUserApi,
  getUserApi,
  logoutUserApi,
  updateUserApi
} from '../../shared/api/usersApi';
import type { TUserDto } from '../../shared/lib/types';
import { userMapperFromDto } from '../../shared/lib/utils/UserMapper';
import type { RootState } from '../../app/store';

type TUserState = {
  isAuthChecked: boolean;
  isAuthenticated: boolean;
  currentUser: TUserDto | null;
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

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async (data: { email: string; password: string }) => {
    return authorizeUserApi(data);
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

const currentUser = (state: RootState) => state.auth.currentUser;

export const getCurrentUser = createSelector([currentUser], (user) => {
  if (user) {
    return userMapperFromDto(user);
  } else {
    return null;
  }
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  selectors: {
    getCurrentUser(state) {
      return userMapperFromDto(state.currentUser); //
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
        state.currentUser = action.payload;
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
      .addCase(updateUser.fulfilled, (state, action) => {
        state.authRequest = false;
        state.currentUser = action.payload;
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
        state.currentUser = action.payload;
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
export const { getIsAuthChecked, getAuthStatus } = authSlice.selectors;
