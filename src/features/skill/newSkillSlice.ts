import {
  createAsyncThunk,
  createSlice,
  type PayloadAction
} from '@reduxjs/toolkit';
import type {
  TNewSkill,
  TNewUser,
  TSubcategory,
  TTown
} from '../../shared/lib/types';
import { registerUserApi } from '../../shared/api/usersApi';

type newSkillState = {
  form: TNewUser;
  error: string | null;
  isLoading: boolean;
};

export type TFieldType<T> = {
  field: keyof T;
  value: string | Date | TTown | TSubcategory[] | TNewSkill;
};

export const newSkillInitialState: newSkillState = {
  form: {
    name: '',
    gender: '',
    birthdate: null,
    town: null,
    skill: null,
    subcategories: [],
    avatar: '',
    email: '',
    password: ''
  },
  error: null,
  isLoading: false
};

export const saveNewSkill = createAsyncThunk(
  'user/registerUser',
  async (user: TNewUser) => registerUserApi(user)
);

export const newSkillSlice = createSlice({
  name: 'newSkill',
  initialState: newSkillInitialState,
  reducers: {
    setFormValue: (state, action: PayloadAction<TFieldType<TNewUser>>) => {
      const { field, value } = action.payload;
      if (field in state.form) {
        (state.form[field] as typeof value) = value;
      }
    }
  },
  selectors: {
    getForm(state) {
      return state;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveNewSkill.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveNewSkill.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(saveNewSkill.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      });
  }
});

export default newSkillSlice;
export const { getForm } = newSkillSlice.selectors;
export const { setFormValue } = newSkillSlice.actions;
