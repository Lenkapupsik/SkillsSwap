import {
  createAsyncThunk,
  createSelector,
  createSlice
} from '@reduxjs/toolkit';
import type { TCategory } from '../../shared/lib/types';
import { getCategoriesApi } from '../../shared/api/categoriesApi';
import type { RootState } from '../../app/store';

type CategoriesState = {
  categories: TCategory[];
  isLoading: boolean;
  error: string | null;
};

export const categoriesInitialState: CategoriesState = {
  categories: [],
  isLoading: false,
  error: null
};

export const fetchCategories = createAsyncThunk(
  'getCategories',
  getCategoriesApi
);

const cattegoriesNull = [];

const getAllCategories = (state: RootState) => state.categories.categories;

export const getAllCategoriesSelector = createSelector(
  getAllCategories,
  (categories) => {
    if (categories.length > 0) {
      return categories;
    } else {
      return cattegoriesNull;
    }
  }
);

export const categoriesSlice = createSlice({
  name: 'categories',
  initialState: categoriesInitialState,
  reducers: {},
  selectors: {
    getCategories(state) {
      return state.categories;
    },
    getCategoryStatus(state) {
      return state.isLoading;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.error = action.error.message as string;
        state.isLoading = false;
      });
  }
});

export default categoriesSlice;
export const { getCategoryStatus } = categoriesSlice.selectors;
